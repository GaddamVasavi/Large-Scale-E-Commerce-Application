import os
from pydantic_settings import BaseSettings
from typing import List

class Settings(BaseSettings):
    APP_NAME: str = "Enterprise E-Commerce AI Engine"
    PORT: int = 8000
    DEBUG: bool = False
    CORS_ORIGINS: List[str] = ["http://localhost:3000", "http://localhost:5000"]
    REDIS_URL: str = os.getenv("REDIS_URL", "redis://localhost:6379/0")
    DATABASE_URL: str = os.getenv("DATABASE_URL", "postgresql://postgres:postgres@localhost:5432/ecommerce_db")
    MODEL_CACHE_DIR: str = os.getenv("MODEL_CACHE_DIR", "./models_cache")
    EMBEDDING_DIMENSION: int = 128
    RECOMMENDATION_TOP_K: int = 10
    FRAUD_THRESHOLD_HIGH_RISK: float = 0.85
    FRAUD_THRESHOLD_SUSPICIOUS: float = 0.55

    class Config:
        case_sensitive = True

settings = Settings()
