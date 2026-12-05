"""Safe runtime configuration for the SafaiOS backend."""

from pathlib import Path

from pydantic import Field, SecretStr
from pydantic_settings import BaseSettings, SettingsConfigDict


REPOSITORY_ROOT = Path(__file__).resolve().parents[3]
DEFAULT_WEIGHTS = (
    REPOSITORY_ROOT
    / "runs/detect/runs/detect/runs/safaios/safaios_yolo11s_v10k_img768/weights/best.pt"
)


class Settings(BaseSettings):
    """Read server settings without ever serializing secrets to clients."""

    model_config = SettingsConfigDict(
        env_file=".env", env_file_encoding="utf-8", extra="ignore"
    )

    app_version: str = "0.1.0"
    cors_origins: list[str] = Field(
        default_factory=lambda: [
            "http://localhost:5173",
            "http://localhost:5174",
            "http://localhost:5175",
            "http://127.0.0.1:5173",
            "http://127.0.0.1:5174",
            "http://127.0.0.1:5175",
        ]
    )
    supabase_url: str = ""
    supabase_publishable_key: SecretStr = SecretStr("")
    supabase_service_role_key: SecretStr = SecretStr("")
    e002_weights_path: Path = DEFAULT_WEIGHTS
    e002_expected_sha256: str = (
        "8bd30b05a0b4a84d95c5e71f213b967d255144a8fe57791ef110b920fc86d073"
    )
    e002_confidence: float = Field(default=0.25, ge=0.0, le=1.0, allow_inf_nan=False)
    e002_iou: float = Field(default=0.60, ge=0.0, le=1.0, allow_inf_nan=False)
    e002_imgsz: int = Field(default=768, ge=32, le=4096)
    e002_device: str = "0"
    e002_half: bool = False
    inference_timeout_seconds: float = Field(
        default=20.0, gt=0.0, le=120.0, allow_inf_nan=False
    )
    inference_max_concurrency: int = Field(default=1, ge=1, le=8)
    signed_url_ttl_seconds: int = Field(default=300, ge=30, le=3600)
    reward_amount: int | None = Field(default=None, gt=0)
    rate_limit_read_requests: int = Field(default=120, ge=1, le=10000)
    rate_limit_mutation_requests: int = Field(default=30, ge=1, le=10000)
    rate_limit_analysis_requests: int = Field(default=8, ge=1, le=10000)
    rate_limit_window_seconds: float = Field(default=60.0, gt=0, le=3600)
    verification_expiry_worker_enabled: bool = False
    verification_expiry_interval_seconds: float = Field(default=300.0, ge=5.0)
