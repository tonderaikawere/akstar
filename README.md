# AK STAR Restaurant Website

Website developed by Tonde (Tonderai Kawere).

## What this repo contains

- `src/` is the Next.js (React) frontend.
- `backend/` is a Python (FastAPI) server that serves the exported static site (`out/`).

## Frontend (Next.js)

### Install

```bash
npm install
```

### Run

```bash
npm run dev
```

The frontend runs at `http://localhost:3000`.

## Build a static export

This repo is configured for static export (`next.config.js` uses `output: "export"`).

Build the site into `out/`:

```bash
npm run build
```

## Python-first (production-like) run

In production, you run **only Python** (FastAPI). Next.js is used only to build/export the site.

## Python (serving the static site)

### Setup

Create a virtual environment and install deps:

```bash
python -m venv .venv
.venv\\Scripts\\activate
pip install -r backend\\requirements.txt
```

### Run

```bash
uvicorn backend.main:app --reload --port 8000
```

The Python server runs at `http://localhost:8000` and serves files from `out/`.

## Make sure everything working

1. Build the static export:

```bash
npm install
npm run build
```

2. Start the Python server:

```bash
python -m venv .venv
.venv\\Scripts\\activate
pip install -r backend\\requirements.txt
uvicorn backend.main:app --reload --port 8000
```

3. Open the site:

- `http://localhost:8000`

4. Quick checks:

- Navbar links scroll to sections
- Hero buttons scroll to `Menu` and `Contact`
- Contact form opens your mail app (mailto)
- Images load in Menu / Offers / News / Gallery

## License

MIT — Copyright (c) 2026 Tonderai Kawere
