# GrowthNest Hiring Portal — Flask Backend (Phase 1)

Modular Flask API using the application factory pattern, Blueprints, Flask-CORS, and SQLAlchemy ORM.

## Local Setup

```bash
cd Backend
python -m venv .venv
source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env        # Update MySQL credentials
python run.py
```

The API listens on `http://localhost:5000` and permits the configured `FRONTEND_ORIGIN` (`http://localhost:5173` by default).

## Phase 1 Read-Only Endpoints

- `GET /api/health` — Backend liveness check
- `GET /api/health/database` — Lightweight `SELECT 1` MySQL check (no credentials exposed)
- `GET /api/departments` — List public departments
- `GET /api/jobs` — Paginated published job listings (`?page=1&per_page=20&department=...&q=...`)
- `GET /api/jobs/<id>` — Public details for a single published job

AWS S3 credentials are optional in Phase 1 (`app/services/storage_service.py` provides the placeholder contract).
