# CloudWise

CloudWise is a stateless cloud service-model advisor and illustrative cost estimation dashboard. It recommends IaaS, PaaS, or SaaS and calculates a simplified monthly estimate in USD.

## Features

- Cloud service-model recommendations based on application type and storage needs.
- Illustrative compute, storage, bandwidth, and monthly cost calculations.
- React dashboard for entering application requirements and viewing results.
- FastAPI endpoints for recommendations, calculations, and health checks.

The current implementation does not integrate Supabase, persist data, or provide saved history.

## Technology stack

- Frontend: React, Vite, and Lucide icons.
- Backend: Python, FastAPI, Pydantic, and Uvicorn.
- Deployment targets: Vercel for the frontend and Render for the backend.
- Supabase is planned but is not integrated.

## Folder structure

```text
cloudwise/
├── backend/
│   ├── advisor.py
│   ├── database.py
│   ├── main.py
│   └── requirements.txt
└── frontend/
    ├── public/
    ├── src/
    ├── index.html
    ├── package.json
    ├── package-lock.json
    └── vite.config.js
```

## Local frontend setup

Use a Node.js version supported by Vite (`^20.19.0` or `>=22.12.0`).

```bash
cd frontend
npm ci
npm run dev -- --host localhost --port 5173
```

Open `http://localhost:5173`. The frontend uses `VITE_API_URL` when set and otherwise falls back to `http://localhost:8000`.

Run the frontend checks and production build with:

```bash
npm run lint
npm run build
```

## Local backend setup

Use Python 3.11 or newer.

```bash
cd backend
python3 -m venv venv
. venv/bin/activate
python -m pip install -r requirements.txt
uvicorn main:app --host 127.0.0.1 --port 8000
```

The API is then available at `http://127.0.0.1:8000`. CORS allows `http://localhost:5173` and `http://127.0.0.1:5173` by default.

## API endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/` | API welcome message. |
| GET | `/health` | Health response containing `roll_no`, `problem`, and `commit`. |
| POST | `/recommend` | Return a cloud service-model recommendation. |
| POST | `/calculate` | Return an illustrative cost breakdown. |

Both POST endpoints accept a JSON body with `app_type`, `users`, `storage`, `compute`, and `bandwidth`. Supported application types are `web`, `mobile`, `ai`, `data`, `gaming`, and `other`. Users must be at least 1; storage, compute, and bandwidth must be non-negative.

## Environment variables

| Variable | Location | Purpose |
| --- | --- | --- |
| `VITE_API_URL` | Frontend | Backend base URL. Defaults to `http://localhost:8000` for local development. |
| `FRONTEND_URL` | Backend | Optional additional production frontend origin allowed by CORS. |
| `CORS_ORIGINS` | Backend | Optional comma-separated list of additional CORS origins. Localhost development origins are always included. |

Wildcard CORS origins are rejected because credentials are enabled.

## Vercel deployment

1. Push the repository to GitHub.
2. Import the repository into Vercel.
3. Set the root directory to `frontend`.
4. Use `npm run build` as the build command and `dist` as the output directory.
5. Add the `VITE_API_URL` environment variable with your Render backend base URL.
6. Deploy and open the Vercel-provided frontend URL.

## Render deployment

1. Push the repository to GitHub.
2. Create a web service from the repository.
3. Set the root directory to `backend`.
4. Use `pip install -r requirements.txt` as the build command.
5. Use `uvicorn main:app --host 0.0.0.0 --port $PORT` as the start command.
6. Set `FRONTEND_URL` to your Vercel frontend origin. Optionally set `CORS_ORIGINS` for additional exact origins.
7. Deploy and verify the Render-provided `/health` endpoint.
