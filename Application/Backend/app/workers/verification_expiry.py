"""Verification-expiry worker for required seven-day escalation."""

from datetime import datetime

from ..models import AuditRecord
from ..repository import Repository


class VerificationExpiryWorker:
    """Escalate elapsed citizen-verification deadlines exactly once."""

    def __init__(self, repository: Repository) -> None:
        self.repository = repository

    def run_once(self, now: datetime | None = None) -> int:
        current = now or datetime.utcnow()
        changed = 0
        for incident in self.repository.list_incidents():
            due_at = incident.citizen_verification_due_at
            if incident.lifecycle_status != "AWAITING_CITIZEN_VERIFICATION":
                continue
            if due_at is None or due_at > current:
                continue
            incident.lifecycle_status = "AWAITING_ADMIN_REVIEW"
            self.repository.save_incident(incident)
            self.repository.add_audit(
                AuditRecord(
                    actor_id=None,
                    action="VERIFICATION_TIMEOUT_ESCALATED",
                    entity_type="incidents",
                    entity_id=incident.id,
                    details={"actor_role": "SYSTEM", "due_at": due_at.isoformat()},
                )
            )
            changed += 1
        return changed
