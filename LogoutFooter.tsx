# BetAI Backend (FastAPI)

## Quick start

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload --port 8000
```

Health check:

- `GET http://localhost:8000/api/v1/health`

## Training flow

1) Upload dataset (JSON):

- `POST /api/v1/training/dataset`

Payload example:

```json
{
  "rows": [
    {
      "sport": "soccer",
      "league": "Liga 1 Perú",
      "home": "Alianza Lima",
      "away": "Universitario",
      "odds_home": 1.85,
      "odds_away": 2.2,
      "odds_draw": 3.1,
      "outcome": "home"
    }
  ]
}
```

2) Train:

- `POST /api/v1/training/train`

3) Predict:

- `POST /api/v1/predict`

## Provider APIs (Opta / Sportradar)

To avoid changing the frontend much, the backend exposes **generic proxy endpoints**.

- `GET /api/v1/providers/opta/{path}`
- `GET /api/v1/providers/sportradar/{path}`

Configure provider base URLs and keys in `.env`.

> Note: Some Opta/Sportradar products use different auth styles (headers, different param names). If your plan differs, tweak `ProviderClient` in `app/services/providers.py`.
