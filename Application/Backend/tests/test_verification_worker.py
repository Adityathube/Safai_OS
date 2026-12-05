from datetime import datetime, timedelta
from uuid import uuid4

from Application.Backend.app.models import IncidentRecord
from Application.Backend.app.repository import InMemoryRepository
from Application.Backend.app.workers.verification_expiry import VerificationExpiryWorker


def test_verification_expiry_escalates_once_and_audits() -> None:
    repository = InMemoryRepository()
    incident = IncidentRecord(
        reporter_id=uuid4(),
        title="Waste",
        description="Road",
        lifecycle_status="AWAITING_CITIZEN_VERIFICATION",
        citizen_verification_due_at=datetime.utcnow() - timedelta(seconds=1),
    )
    repository.save_incident(incident)
    worker = VerificationExpiryWorker(repository)
    assert worker.run_once() == 1
    assert worker.run_once() == 0
    assert incident.lifecycle_status == "AWAITING_ADMIN_REVIEW"
    assert repository.audits[0].action == "VERIFICATION_TIMEOUT_ESCALATED"
    assert repository.audits[0].details["actor_role"] == "SYSTEM"
