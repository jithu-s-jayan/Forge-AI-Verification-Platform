import pytest
from engine.verification.runner import VerificationLoopOrchestrator
from engine.analyzers.base import Finding, FindingCategory, FindingSeverity, VerificationStatus
from engine.verification.evidence_collector import EvidenceCollector


@pytest.mark.asyncio
async def test_verification_loop_stream_lifecycle():
    orchestrator = VerificationLoopOrchestrator()
    finding = Finding(
        id="TEST-VERIF-1",
        analyzer="security_analyzer",
        category=FindingCategory.SECURITY,
        severity=FindingSeverity.CRITICAL,
        confidence=0.94,
        title="Authentication Bypass Vulnerability",
        description="Test description",
        file="src/auth/middleware.ts",
        line_start=14,
        line_end=18,
        cwe_id="CWE-287",
        recommendation="Enforce token verification",
        verification_status=VerificationStatus.UNVERIFIED
    )

    events = []
    async for event in orchestrator.stream_verification_loop(finding, "const sample = 1;"):
        events.append(event)

    # Must cover DETECT, REPRODUCE, FIX, TEST, VERIFY
    steps = [e.step for e in events]
    assert "DETECT" in steps
    assert "REPRODUCE" in steps
    assert "FIX" in steps
    assert "TEST" in steps
    assert "VERIFY" in steps

    final_event = events[-1]
    assert final_event.status == "COMPLETED"
    assert final_event.progress == 100
    assert final_event.evidence is not None
    assert len(final_event.evidence.proof_hash) == 64


def test_evidence_collector_cryptographic_hash():
    collector = EvidenceCollector()
    finding = Finding(
        id="SEC-001",
        analyzer="security_analyzer",
        category=FindingCategory.SECURITY,
        severity=FindingSeverity.HIGH,
        confidence=0.90,
        title="SQL Injection",
        description="Raw SQL",
        file="src/db/queries.ts",
        line_start=1,
        line_end=2,
        recommendation="Fix",
        verification_status=VerificationStatus.UNVERIFIED
    )

    evidence = collector.create_evidence(
        finding=finding,
        verification_id="VRUN-TEST",
        test_output="Passed 55/55 assertions",
        exit_code=0,
        passed_assertions=55,
        total_assertions=55,
        regression=False
    )

    assert evidence.status == VerificationStatus.VERIFIED
    assert evidence.passed_assertions == 55
    assert len(evidence.proof_hash) == 64
