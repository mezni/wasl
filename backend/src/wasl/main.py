import logging
from contextlib import asynccontextmanager

from fastapi import FastAPI

from wasl.core.config import get_settings
from wasl.core.logging import configure_logging


settings = get_settings()
configure_logging(settings.log_level)

logger = logging.getLogger(__name__)


@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info("Wasl API started")
    yield
    logger.info("Wasl API stopped")


app = FastAPI(
    title=settings.app_name,
    description="Solution Architecture Design Platform",
    version="0.1.0",
    debug=settings.debug,
    lifespan=lifespan,
)


@app.get("/health")
def health_check() -> dict[str, str]:
    return {"status": "healthy"}
