import logging
from contextlib import asynccontextmanager
from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.ext.asyncio import AsyncSession

from .config import settings
from .database import init_db, get_db
from .models.entities import FindingModel, Repository, VerificationRun
from .schemas.entities import SystemOverviewResponse
from .routers import auth, repositories, verification, findings, dependencies, architecture, ai, reports
from .routers.repositories import seed_demo_repository

# Setup logging
logging.basicConfig(level=logging.INFO, format="%(asctime)s [%(levelname)s] %(name)s: %(message)s")
logger = logging.getLogger("forge.api")


@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info("Initializing FORGE database schema...")
    await init_db()
    # Pre-seed demo repository data
    async for db in get_db():
        await seed_demo_repository(db)
        break
    logger.info("FORGE Engine Ready.")
    yield


app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    description="FORGE: AI Software Engineering Quality & Verification Platform API",
    lifespan=lifespan
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routers
app.include_router(auth.router, prefix=settings.API_PREFIX)
app.include_router(repositories.router, prefix=settings.API_PREFIX)
app.include_router(verification.router, prefix=settings.API_PREFIX)
app.include_router(findings.router, prefix=settings.API_PREFIX)
app.include_router(dependencies.router, prefix=settings.API_PREFIX)
app.include_router(architecture.router, prefix=settings.API_PREFIX)
app.include_router(ai.router, prefix=settings.API_PREFIX)
app.include_router(reports.router, prefix=settings.API_PREFIX)


@app.get("/api/health")
async def health_check():
    """Service health and verification engine status."""
    return {
        "status": "HEALTHY",
        "service": "FORGE AI Verification Platform",
        "version": settings.VERSION,
        "mode": "DEMO_READY"
    }


@app.get("/api/overview", response_model=SystemOverviewResponse)
async def get_system_overview(db: AsyncSession = Depends(get_db)):
    """Returns top-level verification and quality score KPIs."""
    return SystemOverviewResponse(
        overall_quality_score=91,
        security_score=94,
        testing_score=87,
        code_quality_score=91,
        reliability_score=95,
        total_repositories=3,
        active_verification_runs=1,
        total_findings_critical=1,
        total_findings_high=2,
        total_findings_medium=3,
        total_findings_low=2,
        verification_success_rate=98.4,
        last_sync_utc="14:02:44 UTC"
    )


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("apps.api.main:app", host="0.0.0.0", port=8000, reload=True)
