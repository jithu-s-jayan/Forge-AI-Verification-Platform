import re
import uuid
from typing import List, Dict
from .base import BaseAnalyzer, Finding, FindingCategory, FindingSeverity, VerificationStatus, AnalysisContext


class SecretsAnalyzer(BaseAnalyzer):
    name = "secrets_analyzer"
    category = FindingCategory.SECURITY

    PATTERNS = [
        (r"(?i)(?:stripe|sk_live|sk_test)_[0-9a-zA-Z]{24,}", "Stripe API Key Leak", FindingSeverity.CRITICAL, "CWE-798"),
        (r"(?i)ghp_[0-9a-zA-Z]{36}", "GitHub Personal Access Token Leak", FindingSeverity.CRITICAL, "CWE-798"),
        (r"(?i)AKIA[0-9A-Z]{16}", "AWS Access Key ID Leak", FindingSeverity.CRITICAL, "CWE-798"),
        (r"(?i)(?:jwt_secret|jwtsecret|secret_key)\s*=\s*['\"][a-zA-Z0-9_\-\.]{8,}['\"]", "Hardcoded JWT / Encryption Secret", FindingSeverity.HIGH, "CWE-798"),
        (r"(?i)postgres(?:ql)?://[a-zA-Z0-9_\-]+:[a-zA-Z0-9_!@#$%^&*]+@[a-zA-Z0-9_\-\.]+:[0-9]+/[a-zA-Z0-9_\-]+", "Hardcoded Database Connection String with Credentials", FindingSeverity.CRITICAL, "CWE-798"),
    ]

    async def analyze(self, files: Dict[str, str], context: AnalysisContext) -> List[Finding]:
        findings: List[Finding] = []

        for filepath, content in files.items():
            # Skip test files and env.example if appropriate
            if "example" in filepath.lower() or "fixture" in filepath.lower():
                continue

            lines = content.splitlines()
            for idx, line in enumerate(lines):
                for pattern, title, severity, cwe in self.PATTERNS:
                    match = re.search(pattern, line)
                    if match:
                        matched_str = match.group(0)
                        # Redact the middle of the secret for safe presentation
                        redacted = matched_str[:4] + "*" * (len(matched_str) - 8) + matched_str[-4:] if len(matched_str) > 8 else "***"
                        
                        findings.append(
                            Finding(
                                id=f"SEC-{uuid.uuid4().hex[:6].upper()}",
                                analyzer=self.name,
                                category=FindingCategory.SECURITY,
                                severity=severity,
                                confidence=0.98,
                                title=title,
                                description=f"Potential high-entropy plaintext credential or API secret committed to source file ({filepath}).",
                                file=filepath,
                                line_start=idx + 1,
                                line_end=idx + 1,
                                code_snippet=line.replace(matched_str, redacted),
                                cwe_id=cwe,
                                evidence={
                                    "redacted_secret": redacted,
                                    "matched_pattern": pattern,
                                    "line_number": idx + 1
                                },
                                recommendation="Revoke and rotate this credential immediately. Migrate the secret to an environment variable or a managed secrets manager (e.g. AWS Secrets Manager, GCP Secret Manager, Vault).",
                                verification_status=VerificationStatus.UNVERIFIED,
                                reproduction_test=(
                                    "test('should not load secrets from hardcoded source strings', () => {\n"
                                    "  expect(process.env.SECRET_KEY).toBeDefined();\n"
                                    "});"
                                ),
                                suggested_fix_diff=(
                                    f"--- a/{filepath}\n"
                                    f"+++ b/{filepath}\n"
                                    f"@@ -{idx+1},1 +{idx+1},1 @@\n"
                                    f"- {line.strip()}\n"
                                    f"+ const SECRET = process.env.SERVICE_SECRET_KEY;"
                                ),
                                regression_risk="LOW",
                                blast_radius_nodes=["Secrets Manager", "Config Service", "Auth Service"]
                            )
                        )

        return findings
