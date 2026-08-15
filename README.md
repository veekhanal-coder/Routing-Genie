# Routing Genie

A full-stack Bangkok traffic-routing app, built from a set of UI mockups
(Login, Home, Search, Route Detail, Notifications, Settings). It's a
genuinely working product, not a static prototype: real accounts, a real
SQL database, and real API calls behind every screen.

**Stack**
- **Frontend:** React 19 (Vite), React Router, hand-written CSS matching the mockups' teal/navy design
- **Backend:** Python, FastAPI, JWT auth (bcrypt password hashing)
- **Database:** SQL (SQLite for the demo — schema is portable to Postgres/MySQL, see `backend/schema.sql`)

## Why this exists

The project started from six mockup screens for a Bangkok traffic app.
Rather than leaving it as a click-through design, every screen here is
wired to a real backend: logging in creates a JWT-authenticated session
against a database row, search hits a real `SELECT ... LIKE` query, and
route/notification actions write real rows.

## Project layout

```
routing-genie/
├── backend/            FastAPI + SQL API
│   ├── app/
│   │   ├── main.py         FastAPI app + router wiring
│   │   ├── database.py     SQLAlchemy engine/session, builds DB from schema.sql
│   │   ├── models.py       ORM models
│   │   ├── schemas.py      Pydantic request/response models
│   │   ├── auth.py         JWT + bcrypt helpers
│   │   ├── seed.py         Seeds demo user + Bangkok destinations via raw SQL
│   │   └── routers/        auth, destinations, routes, notifications
│   ├── schema.sql          Hand-written SQL DDL — the source of truth for the DB
│   └── requirements.txt
│
├── frontend/            React (Vite) client
│   ├── src/
│   │   ├── pages/           Login, Home, Search, RouteDetail, Notifications, Settings
│   │   ├── components/      Shared header, bottom nav, map embed, icon set
│   │   ├── context/         Auth context (JWT session)
│   │   └── data/api.js      Talks to the FastAPI backend
│   └── .env.example
│
└── .github/workflows/deploy.yml   Builds & deploys the frontend to GitHub Pages
```

## Running it locally

You need two terminals — one for the API, one for the web app.

### 1. Backend

```bash
cd backend
python3 -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt

python -m app.seed              # creates routing_genie.db from schema.sql + demo data
uvicorn app.main:app --reload --port 8000
```

The API is now at `http://localhost:8000`. Interactive docs (Swagger UI)
are auto-generated at `http://localhost:8000/docs` — useful for poking at
the endpoints directly or dropping a screenshot into a portfolio/CV.

**Demo account:** `demo@routinggenie.app` / `genie123`

### 2. Frontend

```bash
cd frontend
cp .env.example .env.local      # points the app at http://localhost:8000
npm install
npm run dev
```

Open the URL Vite prints (typically `http://localhost:5173`).

## Database schema

`backend/schema.sql` is plain SQL DDL — open it directly to see the design:
`users`, `destinations`, `searches`, `routes`, `traffic_alerts`, and
`notifications`, with foreign keys, a `CHECK` constraint on route status,
and indexes on the columns the app actually queries by. `app/seed.py`
populates it using raw `sqlite3` inserts (not the ORM), so the SQL side of
the project is readable independent of the Python/FastAPI layer.

## Deploying

- **Frontend:** the included GitHub Actions workflow
  (`.github/workflows/deploy.yml`) builds `frontend/` and deploys it to
  GitHub Pages automatically on every push to `main`. Enable Pages under
  your repo's Settings → Pages → Source: "GitHub Actions".
- **Backend:** deploy `backend/` to any Python host that runs
  `uvicorn app.main:app` (Render, Railway, Fly.io, a plain VPS, etc.).
  Set `JWT_SECRET_KEY` to a real secret, and point the frontend's
  `VITE_API_BASE_URL` at the deployed API's URL before building.

## Notes on scope

- The traffic map uses a free OpenStreetMap embed rather than the Google
  Maps API, since the latter needs a billed API key. Swapping it in is a
  one-file change (`frontend/src/components/TrafficMap.jsx`).
- Route ETAs/alternatives are generated from fixed profiles rather than a
  real routing engine (Google Directions, OSRM, etc.) — the database and
  API layer around them are real, but plugging in a live routing provider
  would be the natural next step.
