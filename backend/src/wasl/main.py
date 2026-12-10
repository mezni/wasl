
from fastapi import FastAPI

app = FastAPI(
    title="Wasl API",
    description="Solution Architecture Design Platform",
    version="0.1.0",
)


@app.get("/health")
def health_check() -> dict[str, str]:
    return {"status": "healthy"}

