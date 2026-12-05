"""Advisory geospatial duplicate assessment helpers."""

from datetime import datetime, timedelta
from math import asin, cos, radians, sin, sqrt

from .models import DuplicateAssessmentRecord, IncidentRecord


def haversine_meters(
    latitude_a: float, longitude_a: float, latitude_b: float, longitude_b: float
) -> float:
    """Return great-circle distance in metres between two latitude/longitude points."""
    radius = 6_371_000.0
    delta_latitude = radians(latitude_b - latitude_a)
    delta_longitude = radians(longitude_b - longitude_a)
    value = sin(delta_latitude / 2) ** 2 + cos(radians(latitude_a)) * cos(
        radians(latitude_b)
    ) * sin(delta_longitude / 2) ** 2
    return radius * 2 * asin(sqrt(value))


class DuplicateAssessmentEngine:
    """Create review-only duplicate candidates for nearby recent open incidents."""

    def __init__(self, radius_meters: float = 100.0, window_days: int = 30) -> None:
        self.radius_meters = radius_meters
        self.window_days = window_days

    def assess(
        self, incident: IncidentRecord, candidates: list[IncidentRecord], now: datetime
    ) -> list[DuplicateAssessmentRecord]:
        if incident.latitude is None or incident.longitude is None:
            return []
        cutoff = now - timedelta(days=self.window_days)
        results: list[DuplicateAssessmentRecord] = []
        for candidate in candidates:
            if candidate.id == incident.id or candidate.closed_at or candidate.created_at < cutoff:
                continue
            if candidate.latitude is None or candidate.longitude is None:
                continue
            distance = haversine_meters(
                incident.latitude,
                incident.longitude,
                candidate.latitude,
                candidate.longitude,
            )
            if distance > self.radius_meters:
                continue
            category_overlap = self._category_overlap(incident, candidate)
            score = max(0.0, 1 - distance / self.radius_meters) * 0.7
            score += 0.3 if category_overlap else 0.0
            results.append(
                DuplicateAssessmentRecord(
                    incident_id=incident.id,
                    candidate_incident_id=candidate.id,
                    status="POTENTIAL_MATCH",
                    assessment_evidence={
                        "distance_meters": round(distance, 3),
                        "category_overlap": category_overlap,
                        "score": round(score, 4),
                    },
                )
            )
        return results

    @staticmethod
    def _category_overlap(first: IncidentRecord, second: IncidentRecord) -> bool:
        first_categories = {item.class_name for item in first.analysis.detections} if first.analysis else set()
        second_categories = {item.class_name for item in second.analysis.detections} if second.analysis else set()
        return bool(first_categories & second_categories)
