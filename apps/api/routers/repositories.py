import os
from typing import List, Dict, Any
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from ..database import get_db
from ..models.entities import Repository, FindingModel, VerificationRun
from ..schemas.entities import RepositoryResponse
from engine.verification.runner import VerificationLoopOrchestrator
from engine.analyzers.base import AnalysisContext

router = APIRouter(prefix="/repositories", tags=["Repositories"])


def load_demo_fixture_files() -> Dict[str, str]:
    """Loads realistic fixture files from disk."""
    fixture_dir = os.path.join(os.path.dirname(__file__), "../../../fixtures/demo_repo")
    files = {}
    if os.path.exists(fixture_dir):
        for root, _, filenames in os.walk(fixture_dir):
            for filename in filenames:
                full_path = os.path.join(root, filename)
                rel_path = os.path.relpath(full_path, fixture_dir).replace("\\", "/")
                with open(full_path, "r", encoding="utf-8", errors="ignore") as f:
                    files[rel_path] = f.read()
    return files


async def seed_demo_repository(db: AsyncSession) -> Repository:
    """Seeds the demo repository and runs initial analysis if not already seeded."""
    result = await db.execute(select(Repository).where(Repository.name == "core-auth-service"))
    repo = result.scalars().first()
    if repo:
        return repo

    repo = Repository(
        id="REPO-AUTH-001",
        name="core-auth-service",
        full_name="forge-engine/core-auth-service",
        default_branch="main",
        language="TypeScript",
        framework="Node.js / Express",
        is_demo=True,
        health_score=91,
        security_score=94,
        testing_score=87,
        reliability_score=95
    )
    db.add(repo)
    await db.flush()

    # Run analysis to populate findings
    files = load_demo_fixture_files()
    orchestrator = VerificationLoopOrchestrator()
    context = AnalysisContext(
        repository_id=repo.id,
        repository_name=repo.name,
        branch="main",
        commit_hash="c4f82a9",
        is_demo=True
    )
    findings = await orchestrator.execute_analysis(files, context)

    for f in findings:
        finding_model = FindingModel(
            id=f.id,
            repository_id=repo.id,
            analyzer=f.analyzer,
            category=f.category.value,
            severity=f.severity.value,
            confidence=f.confidence,
            title=f.title,
            description=f.description,
            file=f.file,
            line_start=f.line_start,
            line_end=f.line_end,
            code_snippet=f.code_snippet,
            cwe_id=f.cwe_id,
            evidence_json=f.evidence,
            recommendation=f.recommendation,
            verification_status=f.verification_status.value,
            reproduction_test=f.reproduction_test,
            suggested_fix_diff=f.suggested_fix_diff,
            regression_risk=f.regression_risk,
            blast_radius_nodes=f.blast_radius_nodes
        )
        db.add(finding_model)

    # Add initial verification run
    vrun = VerificationRun(
        id="VRUN-AUTH-INIT",
        repository_id=repo.id,
        branch="main",
        commit_hash="c4f82a9",
        status="COMPLETED",
        total_findings=len(findings),
        verified_findings=1,
        reproduced_findings=len(findings),
        failed_findings=0,
        duration_seconds=1.42,
        is_demo=True
    )
    db.add(vrun)

    # Seed secondary repositories for realistic portfolio
    repo2 = Repository(
        id="REPO-GATE-002",
        name="edge-gateway-proxy",
        full_name="forge-engine/edge-gateway-proxy",
        default_branch="main",
        language="Go / TypeScript",
        framework="Envoy / Express",
        is_demo=True,
        health_score=96,
        security_score=98,
        testing_score=92,
        reliability_score=97
    )
    repo3 = Repository(
        id="REPO-PAY-003",
        name="billing-worker-service",
        full_name="forge-engine/billing-worker-service",
        default_branch="main",
        language="Python",
        framework="FastAPI / Celery",
        is_demo=True,
        health_score=89,
        security_score=92,
        testing_score=84,
        reliability_score=91
    )
    db.add_all([repo2, repo3])

    await db.commit()
    await db.refresh(repo)
    return repo


@router.get("", response_model=List[RepositoryResponse])
async def list_repositories(db: AsyncSession = Depends(get_db)):
    """Lists all connected repositories."""
    result = await db.execute(select(Repository))
    repos = result.scalars().all()
    if not repos:
        await seed_demo_repository(db)
        result = await db.execute(select(Repository))
        repos = result.scalars().all()
    return repos


@router.get("/{repo_id}", response_model=RepositoryResponse)
async def get_repository(repo_id: str, db: AsyncSession = Depends(get_db)):
    """Retrieves a single repository by ID."""
    result = await db.execute(select(Repository).where(Repository.id == repo_id))
    repo = result.scalars().first()
    if not repo:
        raise HTTPException(status_code=404, detail="Repository not found")
    return repo


@router.get("/{repo_id}/files")
async def get_repository_files(repo_id: str):
    """Returns the file tree and file contents of the repository."""
    files = load_demo_fixture_files()
    return {
        "repository_id": repo_id,
        "files": [{"path": k, "size": len(v), "lines": len(v.splitlines())} for k, v in files.items()],
        "contents": files
    }
