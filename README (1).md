from __future__ import annotations

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file='.env', env_file_encoding='utf-8', extra='ignore')

    # API
    app_name: str = 'BetAI Backend'
    env: str = 'development'
    cors_origins: str = 'http://localhost:5173,http://127.0.0.1:5173'

    # Providers
    opta_base_url: str = 'https://api.performfeeds.com'  # common Opta/Perform feed gateway
    opta_api_key: str | None = None

    sportradar_base_url: str = 'https://api.sportradar.com'
    sportradar_api_key: str | None = None

    # API-Football (API-SPORTS)
    # Base URL commonly used by API-Football v3.
    api_football_base_url: str = 'https://v3.football.api-sports.io'
    # If you subscribe directly with API-SPORTS, you typically use header: x-apisports-key
    api_football_api_key: str | None = None
    # If you use RapidAPI, set these instead (and leave api_football_api_key empty)
    api_football_rapidapi_key: str | None = None
    api_football_rapidapi_host: str = 'v3.football.api-sports.io'

    # TheSportsDB
    thesportsdb_base_url: str = 'https://www.thesportsdb.com/api/v1/json'
    # TheSportsDB has a public test key "3" (for development). For production, use your own key.
    thesportsdb_api_key: str = '3'

    # The Odds API
    oddsapi_base_url: str = 'https://api.the-odds-api.com'
    oddsapi_api_key: str | None = None

    # Sportmonks Football API v3
    sportmonks_base_url: str = 'https://api.sportmonks.com/v3/football'
    sportmonks_api_token: str | None = None

    # Storage
    storage_dir: str = 'app/storage'
    model_path: str = 'app/storage/model.joblib'
    dataset_path: str = 'app/storage/dataset.csv'


settings = Settings()
