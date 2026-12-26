
import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field, field_validator
from advisor import recommend_cloud, calculate_cost

app = FastAPI(
    title="CloudWise API",
    description="Smart Cloud Service Advisor",
    version="1.0.0"
)

LOCAL_DEV_ORIGINS = {
    "http://localhost:5173",
    "http://127.0.0.1:5173",
}
SUPPORTED_APP_TYPES = ("web", "mobile", "ai", "data", "gaming", "other")


def get_cors_origins():
    origins = set(LOCAL_DEV_ORIGINS)

    for value in (os.getenv("CORS_ORIGINS", ""), os.getenv("FRONTEND_URL", "")):
        origins.update(
            origin.strip().rstrip("/")
            for origin in value.split(",")
            if origin.strip()
        )

    if "*" in origins:
        raise ValueError("Wildcard CORS origins are not allowed with credentials.")

    return sorted(origins)


app.add_middleware(
    CORSMiddleware,
    allow_origins=get_cors_origins(),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class AdvisorRequest(BaseModel):
    app_type: str = Field(..., min_length=1)
    users: int = Field(..., ge=1)
    storage: float = Field(..., ge=0, allow_inf_nan=False)
    compute: float = Field(..., ge=0, allow_inf_nan=False)
    bandwidth: float = Field(..., ge=0, allow_inf_nan=False)

    @field_validator("app_type", mode="before")
    @classmethod
    def validate_app_type(cls, value):
        if not isinstance(value, str) or not value.strip():
            raise ValueError("app_type must be a non-blank string.")

        normalized = value.strip().lower()
        if normalized not in SUPPORTED_APP_TYPES:
            supported = ", ".join(SUPPORTED_APP_TYPES)
            raise ValueError(f"app_type must be one of: {supported}.")

        return normalized


@app.get("/")
def home():
    return {"message": "Welcome to CloudWise"}


@app.get("/health")
def health():
    return {
        "roll_no": "2500320101296",
        "problem": "CloudWise",
        "commit": "local"
    }


@app.post("/recommend")
def recommendation(data: AdvisorRequest):
    return recommend_cloud(
        data.app_type,
        data.users,
        data.storage
    )


@app.post("/calculate")
def cost_calculation(data: AdvisorRequest):
    return calculate_cost(
        data.compute,
        data.storage,
        data.bandwidth
    )
