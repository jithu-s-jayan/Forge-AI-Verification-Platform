from abc import ABC, abstractmethod
from typing import List, Dict, Any, Optional
from pydantic import BaseModel, Field
from enum import Enum


class FindingCategory(str, Enum):
    SECURITY = "SECURITY"
    QUALITY = "QUALITY"
    TESTING = "TESTING"
    DEPENDENCY = "DEPENDENCY"
    ARCHITECTURE = "ARCHITECTURE"
    PERFORMANCE = "PERFORMANCE"
    DOCUMENTATION = "DOCUMENTATION"


class FindingSeverity(str, Enum):
    CRITICAL = "CRITICAL"
    HIGH = "HIGH"
    MEDIUM = "MEDIUM"
    LOW = "LOW"
    INFO = "INFO"


class VerificationStatus(str, Enum):
    UNVERIFIED = "UNVERIFIED"
    REPRODUCED = "REPRODUCED"
    FIX_PROPOSED = "FIX_PROPOSED"
    TESTING = "TESTING"
    VERIFIED = "VERIFIED"
    FAILED_VERIFICATION = "FAILED_VERIFICATION"
    NEEDS_REVIEW = "NEEDS_REVIEW"


class Finding(BaseModel):
    id: str
    analyzer: str
    category: FindingCategory
    severity: FindingSeverity
    confidence: float = Field(ge=0.0, le=1.0)
    title: str
    description: str
    file: str
    line_start: int
    line_end: int
    code_snippet: Optional[str] = None
    cwe_id: Optional[str] = None
    evidence: Dict[str, Any] = Field(default_factory=dict)
    recommendation: str
    verification_status: VerificationStatus = VerificationStatus.UNVERIFIED
    reproduction_test: Optional[str] = None
    suggested_fix_diff: Optional[str] = None
    regression_risk: Optional[str] = "LOW"
    blast_radius_nodes: List[str] = Field(default_factory=list)


class AnalysisContext(BaseModel):
    repository_id: str
    repository_name: str
    branch: str = "main"
    commit_hash: str = "HEAD"
    is_demo: bool = False
    options: Dict[str, Any] = Field(default_factory=dict)


class BaseAnalyzer(ABC):
    name: str = "base_analyzer"
    category: FindingCategory = FindingCategory.QUALITY

    @abstractmethod
    async def analyze(self, files: Dict[str, str], context: AnalysisContext) -> List[Finding]:
        """Analyze repository files and return structured findings."""
        pass
