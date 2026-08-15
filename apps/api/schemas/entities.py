from typing import List, Dict, Any, Optional
from pydantic import BaseModel, Field, ConfigDict


class FindingResponse(BaseModel):
    id: str
    repository_id: str
    analyzer: str
    category: str
    severity: str
    confidence: float
    title: str
    description: str
    file: str
    line_start: int
    line_end: int
    code_snippet: Optional[str] = None
    cwe_id: Optional[str] = None
    evidence: Dict[str, Any] = Field(default_factory=dict)
    recommendation: str
    verification_status: str
    reproduction_test: Optional[str] = None
    suggested_fix_diff: Optional[str] = None
    regression_risk: Optional[str] = "LOW"
    blast_radius_nodes: List[str] = Field(default_factory=list)
    created_at: float

    model_config = ConfigDict(from_attributes=True)


class RepositoryResponse(BaseModel):
    id: str
    owner_id: Optional[str] = None
    name: str
    full_name: str
    default_branch: str
    language: str
    framework: str
    is_demo: bool
    health_score: int
    security_score: int
    testing_score: int
    reliability_score: int
    created_at: float

    model_config = ConfigDict(from_attributes=True)


class VerificationRunResponse(BaseModel):
    id: str
    repository_id: str
    branch: str
    commit_hash: str
    status: str
    total_findings: int
    verified_findings: int
    reproduced_findings: int
    failed_findings: int
    duration_seconds: float
    is_demo: bool
    created_at: float

    model_config = ConfigDict(from_attributes=True)


class EvidenceResponse(BaseModel):
    id: str
    verification_run_id: str
    finding_id: str
    reproduction_status: str
    patch_applied: bool
    test_run_output: str
    exit_code: int
    passed_assertions: int
    total_assertions: int
    regression_detected: bool
    proof_hash: str
    final_confidence: float
    created_at: float

    model_config = ConfigDict(from_attributes=True)


class UserResponse(BaseModel):
    id: str
    email: str
    name: Optional[str] = None
    avatar_url: Optional[str] = None
    is_demo: bool
    created_at: float

    model_config = ConfigDict(from_attributes=True)


class SystemOverviewResponse(BaseModel):
    overall_quality_score: int = 91
    security_score: int = 94
    testing_score: int = 87
    code_quality_score: int = 91
    reliability_score: int = 95
    total_repositories: int = 3
    active_verification_runs: int = 1
    total_findings_critical: int = 1
    total_findings_high: int = 2
    total_findings_medium: int = 3
    total_findings_low: int = 2
    verification_success_rate: float = 98.4
    last_sync_utc: str = "14:02:44 UTC"


class AnalyzeUrlRequest(BaseModel):
    url: str
    branch: Optional[str] = "main"
    name: Optional[str] = None
    auth_token: Optional[str] = None
    files: Optional[Dict[str, str]] = None


class UploadFilesRequest(BaseModel):
    name: str
    files: Dict[str, str]
    language: Optional[str] = "TypeScript"
    framework: Optional[str] = "Node.js"
    default_branch: Optional[str] = "main"


class AnalyzeRepositoryResult(BaseModel):
    repository: RepositoryResponse
    findings: List[FindingResponse]
    verification_run: Optional[VerificationRunResponse] = None
    stats: Dict[str, Any] = Field(default_factory=dict)
