from fastapi import APIRouter

from wasl.modules.identity.presentation.routes.auth import router as auth_router

router = APIRouter(
    prefix="/identity",
    tags=["Identity"],
)

router.include_router(auth_router)
