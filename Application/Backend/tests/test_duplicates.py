from datetime import datetime
from uuid import uuid4

from Application.Backend.app.duplicates import DuplicateAssessmentEngine, haversine_meters
from Application.Backend.app.models import IncidentRecord


def test_haversine_distance_is_approximately_correct() -> None:
    assert 110_000 < haversine_meters(0, 0, 1, 0) < 112_000


def test_duplicate_assessment_is_advisory_only() -> None:
    first = IncidentRecord(reporter_id=uuid4(), title="A", description="A", latitude=19.0, longitude=72.0)
    second = IncidentRecord(reporter_id=uuid4(), title="B", description="B", latitude=19.0001, longitude=72.0001)
    results = DuplicateAssessmentEngine(radius_meters=100).assess(second, [first], datetime.utcnow())
    assert len(results) == 1
    assert results[0].status == "POTENTIAL_MATCH"
    assert first.lifecycle_status == "DRAFT"
    assert second.lifecycle_status == "DRAFT"
