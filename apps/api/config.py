import os
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    PROJECT_NAME: str = "FORGE AI Verification Platform"
    VERSION: str = "1.0.0"
    API_PREFIX: str = "/api"
    
    DATABASE_URL: str = os.environ.get("DATABASE_URL", "sqlite+aiosqlite:///./forge.db")
    SECRET_KEY: str = os.environ.get("SECRET_KEY", "forge-development-secret-key-2026")
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24
    
    # GitHub OAuth
    GITHUB_CLIENT_ID: str = os.environ.get("GITHUB_CLIENT_ID", "mock_github_client_id")
    GITHUB_CLIENT_SECRET: str = os.environ.get("GITHUB_CLIENT_SECRET", "mock_github_client_secret")
    
    # Gemini AI
    GEMINI_API_KEY: str = os.environ.get("GEMINI_API_KEY", os.environ.get("GOOGLE_API_KEY", ""))
    
    # CORS
    CORS_ORIGINS: list[str] = ["http://localhost:3000", "http://127.0.0.1:3000", "http://localhost:8000"]

    model_config = SettingsConfigDict(case_sensitive=True, extra="ignore")


settings = Settings()
