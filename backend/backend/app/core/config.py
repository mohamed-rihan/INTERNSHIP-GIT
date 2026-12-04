from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    APP_NAME: str = "LoanWise"
    APP_ENV: str = "development"
    DEBUG: bool = True

    DATABASE_URL: str

    FOIR_LIMIT: float = 0.50

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore"
    )


settings = Settings()