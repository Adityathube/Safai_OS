import hashlib

import numpy as np
import pytest

from Application.Backend.app.config import Settings
from Application.Backend.app.inference_adapter import E002InferenceAdapter
from src.detection.boxes import BoundingBox, Prediction


class FakeDetector:
    def __init__(self, _config: object) -> None:
        pass

    def predict(self, _image: np.ndarray) -> list[Prediction]:
        return [Prediction(BoundingBox(0.1, 0.2, 0.4, 0.5), 0, 0.9, "plastic_bottle")]


def test_checkpoint_hash_mismatch_fails_closed(tmp_path) -> None:
    weights = tmp_path / "best.pt"
    weights.write_bytes(b"wrong")
    adapter = E002InferenceAdapter(
        Settings(e002_weights_path=weights, e002_expected_sha256="0" * 64),
        detector_factory=FakeDetector,
    )
    with pytest.raises(RuntimeError, match="integrity"):
        adapter.verify_checkpoint()


def test_prediction_maps_to_detection_response(tmp_path) -> None:
    weights = tmp_path / "best.pt"
    weights.write_bytes(b"expected")
    adapter = E002InferenceAdapter(
        Settings(
            e002_weights_path=weights,
            e002_expected_sha256=hashlib.sha256(b"expected").hexdigest(),
        ),
        detector_factory=FakeDetector,
    )
    response = adapter._predict(np.zeros((10, 10, 3), dtype=np.uint8))
    assert response.num_detections == 1
    assert response.detections[0].class_name == "plastic_bottle"
    assert response.detections[0].box.xmax == 0.4
