from fastapi import FastAPI

from wasl_backend.api.v1.router import api_router
from wasl_backend.core.config import settings


def create_application() -> FastAPI:
    application = FastAPI(
        title=settings.app_name,
        version=settings.app_version,
        description="Wasl solution architecture platform API",
    )

    application.include_router(
        api_router,
        prefix=settings.api_v1_prefix,
    )

    return application


app = create_application()
