# Vazhikaati

A civic-services onboarding app that helps people navigate document and
procedure roadmaps (e.g. property inheritance), track progress through
stages, and locate nearby civic offices on a map.

The project has two parts:

- **frontend/** — React app (Create React App + Craco), using Leaflet/OpenStreetMap
  for maps and shadcn/ui + Tailwind for the interface. All app logic lives in
  `frontend/src/CivicApp.jsx`.
- **backend/** — FastAPI + MongoDB service. Currently ships with only a demo
  `/api/status` endpoint; the frontend does not call it yet, so it's optional
  unless you plan to build on it.

This repo was originally scaffolded on the Emergent app-builder platform.
All Emergent-specific tooling, metadata, and unused dependencies have been
removed so it can be run and deployed independently.

## Prerequisites

- Node.js 18+ and Yarn
- Python 3.11+ (only needed if you run the backend)
- MongoDB (only needed if you run the backend)

## Running the frontend

```bash
cd frontend
cp .env.example .env   # fill in values as needed (defaults work out of the box)
yarn install
yarn start
```

The app runs at http://localhost:3000.

## Running the backend (optional)

```bash
cd backend
cp .env.example .env   # set MONGO_URL and DB_NAME
python -m venv venv && source venv/bin/activate
pip install -r requirements.txt
uvicorn server:app --reload
```

The API runs at http://localhost:8000, with routes under `/api`.

## Notes

- `frontend/src/civicData.js` holds the roadmap/content data the app renders.
- Map tiles and directions come directly from OpenStreetMap/Overpass — no
  API key is required, but be mindful of their usage policies for anything
  beyond light development traffic.
