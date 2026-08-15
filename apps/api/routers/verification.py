import json
import asyncio
from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import StreamingResponse
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from ..database import get_db
from ..models.entities import VerificationRun, FindingModel, EvidenceModel
from ..schemas.entities import VerificationRunResponse
from engine.verification.runner import VerificationLoopOrchestrator
from engine.analyzers.base import Finding, FindingCategory, FindingSeverity, VerificationStatus
from .repositories import load_demo_fixture_files

router = APIRouter(prefix="/verification-runs", tags=["Verification Loop"])


@router.get("", response_model=List[VerificationRunResponse])
async def list_verification_runs(db: AsyncSession = Depends(get_db)):
    """Lists recent verification loop runs."""
    result = await db.execute(select(VerificationRun).order_by(VerificationRun.created_at.desc()))
    return result.scalars().all()


@router.get("/{run_id}/stream")
async def stream_verification_run(run_id: str, finding_id: Optional[str] = None, db: AsyncSession = Depends(get_db)):
    """Streams live Server-Sent Events (SSE) for the 5-step verification loop."""
    
    # Locate or create the target finding for the run
    target_finding: Optional[FindingModel] = None
    if finding_id:
        res = await db.execute(select(FindingModel).where(FindingModel.id == finding_id))
        target_finding = res.scalars().first()

    if not target_finding:
        res = await db.execute(select(FindingModel).limit(1))
        target_finding = res.scalars().first()

    files = load_demo_fixture_files()
    context_code = files.get(target_finding.file if target_finding else "src/auth/middleware.ts", "")

    # Convert DB model to Engine Finding
    engine_finding = Finding(
        id=target_finding.id if target_finding else "FIND-402",
        analyzer=target_finding.analyzer if target_finding else "security_analyzer",
        category=FindingCategory(target_finding.category) if target_finding else FindingCategory.SECURITY,
        severity=FindingSeverity(target_finding.severity) if target_finding else FindingSeverity.CRITICAL,
        confidence=target_finding.confidence if target_finding else 0.94,
        title=target_finding.title if target_finding else "Authentication Bypass Vulnerability",
        description=target_finding.description if target_finding else "Missing token validation on internal path prefix.",
        file=target_finding.file if target_finding else "src/auth/middleware.ts",
        line_start=target_finding.line_start if target_finding else 14,
        line_end=target_finding.line_end if target_finding else 18,
        code_snippet=target_finding.code_snippet if target_finding else "if (req.path.startsWith('/api/internal/')) { req.user = { role: 'system' }; }",
        cwe_id=target_finding.cwe_id if target_finding else "CWE-287",
        recommendation=target_finding.recommendation if target_finding else "Enforce uniform JWT validation.",
        verification_status=VerificationStatus.UNVERIFIED,
        reproduction_test=target_finding.reproduction_test if target_finding else None,
        suggested_fix_diff=target_finding.suggested_fix_diff if target_finding else None
    )

    async def event_generator():
        orchestrator = VerificationLoopOrchestrator()
        async for event in orchestrator.stream_verification_loop(engine_finding, context_code):
            event_data = event.model_dump()
            yield f"data: {json.dumps(event_data)}\n\n"
            await asyncio.sleep(0.1)

    return StreamingResponse(event_generator(), media_type="text/event-stream")
