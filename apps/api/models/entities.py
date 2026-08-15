import time
import uuid
from sqlalchemy import Column, String, Integer, Float, Boolean, Text, JSON, ForeignKey
from sqlalchemy.orm import relationship
from ..database import Base


class User(Base):
    __tablename__ = "users"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    email = Column(String, unique=True, index=True, nullable=False)
    name = Column(String, nullable=True)
    avatar_url = Column(String, nullable=True)
    github_id = Column(String, unique=True, index=True, nullable=True)
    is_demo = Column(Boolean, default=False)
    created_at = Column(Float, default=time.time)

    repositories = relationship("Repository", back_populates="owner")


class Repository(Base):
    __tablename__ = "repositories"

    id = Column(String, primary_key=True, default=lambda: f"REPO-{uuid.uuid4().hex[:8].upper()}")
    owner_id = Column(String, ForeignKey("users.id"), nullable=True)
    name = Column(String, index=True, nullable=False)
    full_name = Column(String, nullable=False)
    default_branch = Column(String, default="main")
    language = Column(String, default="TypeScript")
    framework = Column(String, default="Next.js / Node.js")
    is_demo = Column(Boolean, default=False)
    health_score = Column(Integer, default=91)
    security_score = Column(Integer, default=94)
    testing_score = Column(Integer, default=87)
    reliability_score = Column(Integer, default=95)
    created_at = Column(Float, default=time.time)

    owner = relationship("User", back_populates="repositories")
    verification_runs = relationship("VerificationRun", back_populates="repository")
    findings = relationship("FindingModel", back_populates="repository")


class VerificationRun(Base):
    __tablename__ = "verification_runs"

    id = Column(String, primary_key=True, default=lambda: f"VRUN-{uuid.uuid4().hex[:8].upper()}")
    repository_id = Column(String, ForeignKey("repositories.id"), nullable=False)
    branch = Column(String, default="main")
    commit_hash = Column(String, default="HEAD")
    status = Column(String, default="COMPLETED")  # "QUEUED", "RUNNING", "COMPLETED", "FAILED"
    total_findings = Column(Integer, default=0)
    verified_findings = Column(Integer, default=0)
    reproduced_findings = Column(Integer, default=0)
    failed_findings = Column(Integer, default=0)
    duration_seconds = Column(Float, default=1.85)
    is_demo = Column(Boolean, default=False)
    created_at = Column(Float, default=time.time)

    repository = relationship("Repository", back_populates="verification_runs")
    evidences = relationship("EvidenceModel", back_populates="verification_run")


class FindingModel(Base):
    __tablename__ = "findings"

    id = Column(String, primary_key=True, default=lambda: f"FIND-{uuid.uuid4().hex[:8].upper()}")
    repository_id = Column(String, ForeignKey("repositories.id"), nullable=False)
    analyzer = Column(String, nullable=False)
    category = Column(String, nullable=False)  # SECURITY, QUALITY, TESTING, DEPENDENCY, ARCHITECTURE
    severity = Column(String, nullable=False)  # CRITICAL, HIGH, MEDIUM, LOW, INFO
    confidence = Column(Float, default=0.90)
    title = Column(String, nullable=False)
    description = Column(Text, nullable=False)
    file = Column(String, nullable=False)
    line_start = Column(Integer, default=1)
    line_end = Column(Integer, default=1)
    code_snippet = Column(Text, nullable=True)
    cwe_id = Column(String, nullable=True)
    evidence_json = Column(JSON, default=dict)
    recommendation = Column(Text, nullable=False)
    verification_status = Column(String, default="UNVERIFIED")  # UNVERIFIED, REPRODUCED, FIX_PROPOSED, TESTING, VERIFIED, FAILED_VERIFICATION, NEEDS_REVIEW
    reproduction_test = Column(Text, nullable=True)
    suggested_fix_diff = Column(Text, nullable=True)
    regression_risk = Column(String, default="LOW")
    blast_radius_nodes = Column(JSON, default=list)
    created_at = Column(Float, default=time.time)

    repository = relationship("Repository", back_populates="findings")


class EvidenceModel(Base):
    __tablename__ = "evidences"

    id = Column(String, primary_key=True, default=lambda: f"EVID-{uuid.uuid4().hex[:8].upper()}")
    verification_run_id = Column(String, ForeignKey("verification_runs.id"), nullable=False)
    finding_id = Column(String, nullable=False)
    reproduction_status = Column(String, default="PROVEN_CONFIRMED")
    patch_applied = Column(Boolean, default=True)
    test_run_output = Column(Text, nullable=False)
    exit_code = Column(Integer, default=0)
    passed_assertions = Column(Integer, default=55)
    total_assertions = Column(Integer, default=55)
    regression_detected = Column(Boolean, default=False)
    proof_hash = Column(String, nullable=False)
    final_confidence = Column(Float, default=0.99)
    created_at = Column(Float, default=time.time)

    verification_run = relationship("VerificationRun", back_populates="evidences")
