"""Supabase Auth verification and server-side role lookup."""

from typing import Protocol
from uuid import UUID

import httpx
from fastapi import Depends, HTTPException, Request, status

from .config import Settings
from .models import Actor, Role


class AuthGateway(Protocol):
    async def authenticate(self, bearer_token: str) -> Actor: ...


class SupabaseAuthGateway:
    """Verify a bearer token with Supabase Auth before reading server-side roles."""

    def __init__(
        self, settings: Settings, client: httpx.AsyncClient | None = None
    ) -> None:
        self._settings = settings
        self._client = client or httpx.AsyncClient(timeout=10.0)
        self._owns_client = client is None

    async def authenticate(self, bearer_token: str) -> Actor:
        if (
            not self._settings.supabase_url
            or not self._settings.supabase_publishable_key.get_secret_value()
        ):
            raise HTTPException(
                status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
                detail="authentication is not configured",
            )
        headers = {
            "apikey": self._settings.supabase_publishable_key.get_secret_value(),
            "Authorization": f"Bearer {bearer_token}",
        }
        response = await self._client.get(
            f"{self._settings.supabase_url.rstrip('/')}/auth/v1/user", headers=headers
        )
        if response.status_code != status.HTTP_200_OK:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="invalid authentication token",
            )
        payload = response.json()
        try:
            actor_id = UUID(payload["id"])
        except (KeyError, ValueError) as exc:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="invalid authentication subject",
            ) from exc
        return await self._actor_with_server_roles(actor_id)

    async def _actor_with_server_roles(self, actor_id: UUID) -> Actor:
        service_key = self._settings.supabase_service_role_key.get_secret_value()
        if not service_key:
            raise HTTPException(
                status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
                detail="authorization is not configured",
            )
        headers = {"apikey": service_key, "Authorization": f"Bearer {service_key}"}
        base = f"{self._settings.supabase_url.rstrip('/')}/rest/v1"
        roles_response = await self._client.get(
            f"{base}/user_roles",
            params={
                "user_id": f"eq.{actor_id}",
                "revoked_at": "is.null",
                "select": "role",
            },
            headers=headers,
        )
        profile_response = await self._client.get(
            f"{base}/profiles",
            params={"user_id": f"eq.{actor_id}", "select": "display_name"},
            headers=headers,
        )
        permissions_response = await self._client.get(
            f"{base}/admin_permissions",
            params={
                "admin_user_id": f"eq.{actor_id}",
                "revoked_at": "is.null",
                "select": "permission_key",
            },
            headers=headers,
        )
        if (
            roles_response.status_code >= 400
            or profile_response.status_code >= 400
            or permissions_response.status_code >= 400
        ):
            raise HTTPException(
                status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
                detail="authorization lookup failed",
            )
        roles: set[Role] = {
            row["role"]
            for row in roles_response.json()
            if row.get("role") in {"CITIZEN", "DRIVER", "VIEWER", "ADMIN", "SUPERADMIN"}
        }
        permissions = {
            row["permission_key"]
            for row in permissions_response.json()
            if row.get("permission_key")
        }
        profiles = profile_response.json()
        display_name = profiles[0].get("display_name") if profiles else None
        return Actor(
            actor_id=actor_id,
            roles=roles,
            permissions=permissions,
            display_name=display_name,
        )

    async def close(self) -> None:
        if self._owns_client:
            await self._client.aclose()


class StaticAuthGateway:
    """Test-only token-to-actor mapping. It is never selected by production settings."""

    def __init__(self, actors: dict[str, Actor]) -> None:
        self.actors = actors

    async def authenticate(self, bearer_token: str) -> Actor:
        actor = self.actors.get(bearer_token)
        if actor is None:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="invalid authentication token",
            )
        return actor


def get_auth_gateway(request: Request) -> AuthGateway:
    return request.app.state.auth_gateway


async def current_actor(
    request: Request, gateway: AuthGateway = Depends(get_auth_gateway)
) -> Actor:
    authorization = request.headers.get("Authorization", "")
    scheme, _, token = authorization.partition(" ")
    if scheme.lower() != "bearer" or not token:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED, detail="missing bearer token"
        )
    return await gateway.authenticate(token)


def require_mutation_actor(actor: Actor = Depends(current_actor)) -> Actor:
    if actor.is_viewer_only:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN, detail="viewer access is read-only"
        )
    return actor


def require_admin(actor: Actor = Depends(require_mutation_actor)) -> Actor:
    if not actor.is_admin:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN, detail="admin role required"
        )
    return actor
