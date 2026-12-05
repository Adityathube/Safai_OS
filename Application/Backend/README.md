# SafaiOS Backend

This FastAPI service is the trusted boundary between Citizen, Driver, and Admin clients; Supabase; private media storage; and the frozen E002 detector. Browser clients must never receive a service-role key, AI-provider credential, role authority, balance authority, or workflow-transition authority.

## Local run

Install the backend-only dependencies and start the API from the repository root:

```powershell
.\.venv\Scripts\python.exe -m pip install -r Application\Backend\requirements.txt
.\.venv\Scripts\uvicorn.exe Application.Backend.app.main:app --reload --port 8000
```

Configure server-only values in an ignored `.env` file. Required production values are `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, and the E002 checkpoint settings documented in `Application/Documentation/ML_INTEGRATION_CONTRACT.md`. `REWARD_AMOUNT` is deliberately unset until product policy approves a reward amount; an approval cannot close an incident while that policy is absent.

The API defaults to the three local Track B origins on ports `5173`, `5174`, and
`5175`, for both `localhost` and `127.0.0.1`.

## OpenAPI surface

| Endpoint | Purpose |
|---|---|
| `GET /health` | Health response using the existing repository schema. |
| `GET /auth/me` | Verified identity, backend-derived role, and display name. |
| `POST /incidents/drafts` | Citizen-owned draft creation. |
| `POST /incidents/drafts/analyze` | E002 evidence for a draft only. |
| `POST /incidents/{id}/submit` | Draft submission and duplicate-assessment request. |
| `GET /incidents`, `GET /incidents/{id}` | Role-scoped incident reads. |
| `POST /incidents/{id}/assign` | Admin assignment. |
| `POST /incidents/{id}/assignment/accept`, `/start` | Assigned-driver work updates. |
| `POST /incidents/{id}/evidence` | Assigned-driver evidence submission. |
| `POST /incidents/{id}/verify`, `/admin-verify` | Citizen or fallback Admin verification. |
| `GET /ledger/me` | Read-only ledger history. |
| `GET /audit-logs` | Admin or Viewer audit access. |
| `POST /media/signed-upload`, `GET /media/signed-url` | Authorized short-lived private storage URLs. |

Draft-analysis image bytes are decoded and re-encoded before inference. This
removes EXIF, GPS, camera, and other source metadata, rejects corrupt inputs,
and calculates a SHA-256 hash of the clean content. Duplicate assessment uses
nearby, recent incidents as advisory records only: it never merges, deletes, or
closes an incident. The expiry worker can be enabled with
`VERIFICATION_EXPIRY_WORKER_ENABLED=true`; it moves elapsed seven-day citizen
verification deadlines to Admin review.

All responses include `X-Request-ID`. Per-process sliding-window limits return
`429` and `Retry-After`; analysis and mutation routes have stricter limits.

Every mutable endpoint derives the actor from a verified bearer token, validates role/ownership/assignment and current state, and writes an audit record. The reporting citizen may verify assigned-driver cleanup. A cleanup performer can never verify their own work. Evidence submission cannot close an incident or create Coins.

## Validation

```powershell
.\.venv\Scripts\python.exe -m pytest Application\Backend\tests -v
.\.venv\Scripts\python.exe -m pytest tests -q
\.venv\Scripts\python.exe -m flake8 --config Application\Backend\.flake8 Application\Backend
\.venv\Scripts\python.exe -m black --check Application\Backend
node scripts\secret-scan.mjs
node scripts\check-links.mjs
```

The backend test suite uses a fake detector, in-memory store, and static authentication gateway. It never loads E002, calls Supabase, or requires a local database.
