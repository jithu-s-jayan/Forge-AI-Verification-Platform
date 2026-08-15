from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from engine.ai.gemini_service import GeminiService, FindingExplanation, ReproductionTestProposal, PatchProposal, RegressionRiskAssessment
from engine.analyzers.base import Finding, FindingCategory, FindingSeverity, VerificationStatus

router = APIRouter(prefix="/ai", tags=["AI Reasoning Engine"])
gemini_service = GeminiService()


class FindingAIRequest(BaseModel):
    finding_id: str
    title: str
    file: str
    line_start: int
    line_end: int
    cwe_id: str = "CWE-287"
    category: str = "SECURITY"
    severity: str = "CRITICAL"
    code_snippet: str = ""
    file_content: str = ""


@router.post("/explain", response_model=FindingExplanation)
async def explain_finding(req: FindingAIRequest):
    """Generates structured Gemini explanation for finding mechanism and attack vector."""
    finding = Finding(
        id=req.finding_id,
        analyzer="security_analyzer",
        category=FindingCategory(req.category),
        severity=FindingSeverity(req.severity),
        confidence=0.94,
        title=req.title,
        description="Target vulnerability analysis",
        file=req.file,
        line_start=req.line_start,
        line_end=req.line_end,
        cwe_id=req.cwe_id,
        recommendation="Follow verified fix guidance",
        verification_status=VerificationStatus.UNVERIFIED
    )
    return await gemini_service.explain_finding(finding, req.file_content or req.code_snippet)


@router.post("/reproduce", response_model=ReproductionTestProposal)
async def generate_reproduction(req: FindingAIRequest):
    """Generates Vitest/Jest reproduction test code."""
    finding = Finding(
        id=req.finding_id,
        analyzer="security_analyzer",
        category=FindingCategory(req.category),
        severity=FindingSeverity(req.severity),
        confidence=0.94,
        title=req.title,
        description="Target vulnerability analysis",
        file=req.file,
        line_start=req.line_start,
        line_end=req.line_end,
        cwe_id=req.cwe_id,
        recommendation="Follow verified fix guidance",
        verification_status=VerificationStatus.UNVERIFIED
    )
    return await gemini_service.generate_reproduction_test(finding, req.file_content or req.code_snippet)


@router.post("/suggest-fix", response_model=PatchProposal)
async def suggest_fix(req: FindingAIRequest):
    """Generates unified diff remediation patch."""
    finding = Finding(
        id=req.finding_id,
        analyzer="security_analyzer",
        category=FindingCategory(req.category),
        severity=FindingSeverity(req.severity),
        confidence=0.94,
        title=req.title,
        description="Target vulnerability analysis",
        file=req.file,
        line_start=req.line_start,
        line_end=req.line_end,
        cwe_id=req.cwe_id,
        recommendation="Follow verified fix guidance",
        verification_status=VerificationStatus.UNVERIFIED
    )
    return await gemini_service.suggest_fix(finding, req.file_content or req.code_snippet)


@router.post("/regression-risk", response_model=RegressionRiskAssessment)
async def assess_regression(req: FindingAIRequest):
    """Assesses regression blast radius and risk score."""
    finding = Finding(
        id=req.finding_id,
        analyzer="security_analyzer",
        category=FindingCategory(req.category),
        severity=FindingSeverity(req.severity),
        confidence=0.94,
        title=req.title,
        description="Target vulnerability analysis",
        file=req.file,
        line_start=req.line_start,
        line_end=req.line_end,
        cwe_id=req.cwe_id,
        recommendation="Follow verified fix guidance",
        verification_status=VerificationStatus.UNVERIFIED
    )
    return await gemini_service.assess_regression_risk(finding, "")
