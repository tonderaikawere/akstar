import os

from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from dotenv import load_dotenv


load_dotenv()


app = FastAPI()

static_dir = os.path.abspath(os.getenv("STATIC_DIR", os.path.join(os.path.dirname(__file__), "..", "out")))


@app.get("/health")
def health():
    return {"ok": True}


if os.path.isdir(static_dir):
    app.mount("/", StaticFiles(directory=static_dir, html=True), name="static")
