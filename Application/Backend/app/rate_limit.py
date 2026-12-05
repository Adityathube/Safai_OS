"""Async-safe sliding-window request limiting without BaseHTTPMiddleware."""

import asyncio
import time
from collections import defaultdict, deque
from typing import Deque

from starlette.types import ASGIApp, Receive, Scope, Send


class RateLimiter:
    """Apply per-actor-or-IP sliding-window limits in one application process."""

    def __init__(
        self,
        app: ASGIApp,
        read_limit: int,
        mutation_limit: int,
        analysis_limit: int,
        window_seconds: float,
    ) -> None:
        self.app = app
        self.read_limit = read_limit
        self.mutation_limit = mutation_limit
        self.analysis_limit = analysis_limit
        self.window_seconds = window_seconds
        self._requests: dict[str, Deque[float]] = defaultdict(deque)
        self._lock = asyncio.Lock()

    async def __call__(self, scope: Scope, receive: Receive, send: Send) -> None:
        if scope["type"] != "http":
            await self.app(scope, receive, send)
            return
        headers = {key.lower(): value for key, value in scope["headers"]}
        path, method = scope["path"], scope["method"]
        now = time.monotonic()
        key = f"{self._identity(headers, scope)}:{method}:{self._group(method, path)}"
        async with self._lock:
            bucket = self._requests[key]
            while bucket and bucket[0] <= now - self.window_seconds:
                bucket.popleft()
            if len(bucket) >= self._limit(method, path):
                retry_after = max(1, int(bucket[0] + self.window_seconds - now) + 1)
                await send({"type": "http.response.start", "status": 429, "headers": [(b"content-type", b"application/json"), (b"retry-after", str(retry_after).encode())]})
                await send({"type": "http.response.body", "body": b'{"detail":"rate limit exceeded","error":{"code":"429","message":"rate limit exceeded"}}'})
                return
            bucket.append(now)
        await self.app(scope, receive, send)

    def reset(self) -> None:
        self._requests.clear()

    def _limit(self, method: str, path: str) -> int:
        if path == "/incidents/drafts/analyze":
            return self.analysis_limit
        return self.mutation_limit if method != "GET" else self.read_limit

    @staticmethod
    def _group(method: str, path: str) -> str:
        if path == "/incidents/drafts/analyze":
            return "analysis"
        return "mutation" if method != "GET" else "read"

    @staticmethod
    def _identity(headers: dict[bytes, bytes], scope: Scope) -> str:
        authorization = headers.get(b"authorization")
        if authorization:
            return f"actor:{authorization.decode(errors='ignore').split()[-1]}"
        client = scope.get("client")
        return f"ip:{client[0] if client else 'unknown'}"
