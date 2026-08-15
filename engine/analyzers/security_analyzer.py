import re
import uuid
from typing import List, Dict, Any
from .base import BaseAnalyzer, Finding, FindingCategory, FindingSeverity, VerificationStatus, AnalysisContext


class SecurityAnalyzer(BaseAnalyzer):
    name = "security_analyzer"
    category = FindingCategory.SECURITY

    async def analyze(self, files: Dict[str, str], context: AnalysisContext) -> List[Finding]:
        findings: List[Finding] = []

        for filepath, content in files.items():
            lines = content.splitlines()

            # 1. Check for Authentication Bypass (e.g. prefix path match bypassing auth)
            for idx, line in enumerate(lines):
                if re.search(r"req\.path\.startsWith\(['\"]/api/internal/", line) or re.search(r"path\.startswith\(['\"]/api/internal/", line):
                    # Check if next lines set role = 'system' without token verification
                    window = "\n".join(lines[max(0, idx - 2):min(len(lines), idx + 10)])
                    if "role" in window and ("system" in window or "admin" in window):
                        findings.append(
                            Finding(
                                id=f"SEC-{uuid.uuid4().hex[:6].upper()}",
                                analyzer=self.name,
                                category=FindingCategory.SECURITY,
                                severity=FindingSeverity.CRITICAL,
                                confidence=0.94,
                                title="Authentication Bypass Vulnerability",
                                description="The middleware contains a hardcoded logic branch that skips JWT validation for any request where the path begins with '/api/internal/' and subsequently assigns elevated 'system' privileges to the request context. Reverse proxies and path traversal can allow unauthenticated external access.",
                                file=filepath,
                                line_start=idx + 1,
                                line_end=min(len(lines), idx + 8),
                                code_snippet="\n".join(lines[max(0, idx - 1):min(len(lines), idx + 8)]),
                                cwe_id="CWE-287",
                                evidence={
                                    "vulnerable_branch": line.strip(),
                                    "attack_vector": "Path traversal or reverse-proxy bypass (e.g. /api/v1/../internal/metrics)",
                                    "impact": "Unauthenticated external callers gain elevated system credentials.",
                                    "cvss_score": 9.8
                                },
                                recommendation="Enforce uniform cryptographically signed JWT validation or mutual TLS (mTLS) for all internal routes. Never bypass authorization checks based on untrusted raw path prefixes.",
                                verification_status=VerificationStatus.UNVERIFIED,
                                reproduction_test=(
                                    "describe('Auth Middleware Security', () => {\n"
                                    "  it('should reject unauthenticated external calls to /api/internal endpoints', async () => {\n"
                                    "    const res = await request(app).get('/api/internal/system/status');\n"
                                    "    expect(res.status).toBe(401);\n"
                                    "    expect(res.body.error).toBe('Unauthorized');\n"
                                    "  });\n"
                                    "});"
                                ),
                                suggested_fix_diff=(
                                    "--- a/" + filepath + "\n"
                                    "+++ b/" + filepath + "\n"
                                    "@@ -140,8 +140,8 @@\n"
                                    "- if (req.path.startsWith('/api/internal/')) {\n"
                                    "-   req.user = { role: 'system' };\n"
                                    "-   return next();\n"
                                    "- }\n"
                                    "+ const isValidInternal = verifyInternalServiceToken(authHeader);\n"
                                    "+ if (!isValidInternal && req.path.startsWith('/api/internal/')) {\n"
                                    "+   return res.status(403).json({ error: 'Forbidden internal access' });\n"
                                    "+ }"
                                ),
                                regression_risk="MEDIUM",
                                blast_radius_nodes=["API Gateway", "Auth Middleware", "Core Services", "Database SVC"]
                            )
                        )

            # 2. Check for SQL Injection (Raw string formatting in database queries)
            for idx, line in enumerate(lines):
                if re.search(r"SELECT\s+.*\s+FROM\s+.*\s+WHERE\s+.*(\+|=`|\$\{)", line, re.IGNORECASE) or \
                   re.search(r"cursor\.execute\s*\(\s*f['\"].*SELECT.*\{", line, re.IGNORECASE) or \
                   re.search(r"db\.query\(`SELECT .* \$\{", line, re.IGNORECASE):
                    findings.append(
                        Finding(
                            id=f"SEC-{uuid.uuid4().hex[:6].upper()}",
                            analyzer=self.name,
                            category=FindingCategory.SECURITY,
                            severity=FindingSeverity.HIGH,
                            confidence=0.91,
                            title="Direct SQL Injection in Dynamic Query Construction",
                            description="Unescaped user-supplied input is directly concatenated into a SQL statement without parameterized placeholders or an ORM prepared statement.",
                            file=filepath,
                            line_start=idx + 1,
                            line_end=idx + 2,
                            code_snippet=line.strip(),
                            cwe_id="CWE-89",
                            evidence={
                                "vulnerable_pattern": line.strip(),
                                "attack_payload": "' OR 1=1 --",
                                "impact": "Arbitrary database read/write and possible privilege escalation."
                            },
                            recommendation="Replace string interpolation with parameterized queries or prepared statements (e.g. db.query('SELECT * FROM users WHERE id = $1', [userId])).",
                            verification_status=VerificationStatus.UNVERIFIED,
                            reproduction_test=(
                                "test('should reject SQL injection payloads in user lookup', async () => {\n"
                                "  const maliciousInput = \"1' OR '1'='1\";\n"
                                "  const result = await findUserById(maliciousInput);\n"
                                "  expect(result).toBeNull();\n"
                                "});"
                            ),
                            suggested_fix_diff=(
                                "--- a/" + filepath + "\n"
                                "+++ b/" + filepath + "\n"
                                "@@ -45,1 +45,1 @@\n"
                                "- const user = await db.query(`SELECT * FROM users WHERE id = '${userId}'`);\n"
                                "+ const user = await db.query('SELECT * FROM users WHERE id = $1', [userId]);"
                            ),
                            regression_risk="LOW",
                            blast_radius_nodes=["Database Repository", "User Controller", "Audit Log"]
                        )
                    )

            # 3. Check for Insecure Deserialization / eval
            for idx, line in enumerate(lines):
                if re.search(r"\beval\s*\(", line) or re.search(r"pickle\.loads\s*\(", line) or re.search(r"yaml\.load\s*\([^,)]+\)", line):
                    findings.append(
                        Finding(
                            id=f"SEC-{uuid.uuid4().hex[:6].upper()}",
                            analyzer=self.name,
                            category=FindingCategory.SECURITY,
                            severity=FindingSeverity.CRITICAL,
                            confidence=0.96,
                            title="Insecure Deserialization / Arbitrary Code Execution",
                            description="Use of unsafe deserialization or dynamic code evaluation on untrusted payload, which can enable Remote Code Execution (RCE).",
                            file=filepath,
                            line_start=idx + 1,
                            line_end=idx + 1,
                            code_snippet=line.strip(),
                            cwe_id="CWE-502",
                            evidence={
                                "vulnerable_call": line.strip(),
                                "impact": "Remote Code Execution (RCE) on host container."
                            },
                            recommendation="Use safe parsers such as JSON.parse, yaml.safe_load, or schema-validated data contracts.",
                            verification_status=VerificationStatus.UNVERIFIED,
                            reproduction_test=(
                                "test('should safely reject executable deserialization payloads', () => {\n"
                                "  expect(() => parsePayload(maliciousPayload)).toThrow(SecurityError);\n"
                                "});"
                            ),
                            suggested_fix_diff=(
                                "--- a/" + filepath + "\n"
                                "+++ b/" + filepath + "\n"
                                "@@ -30,1 +30,1 @@\n"
                                "- const data = eval('(' + req.body.payload + ')');\n"
                                "+ const data = JSON.parse(req.body.payload);"
                            ),
                            regression_risk="LOW",
                            blast_radius_nodes=["Ingestion Worker", "API Handler"]
                        )
                    )

            # 4. Check for Timing Attacks in Auth
            for idx, line in enumerate(lines):
                if ("password" in line.lower() or "token" in line.lower() or "signature" in line.lower()) and ("===" in line or "==" in line) and "crypto.timingSafeEqual" not in content and "hmac.compare_digest" not in content:
                    if "if (" in line or "if " in line:
                        findings.append(
                            Finding(
                                id=f"SEC-{uuid.uuid4().hex[:6].upper()}",
                                analyzer=self.name,
                                category=FindingCategory.SECURITY,
                                severity=FindingSeverity.MEDIUM,
                                confidence=0.88,
                                title="Timing Attack Vulnerability in Cryptographic Comparison",
                                description="Standard string comparison operators ('==' or '===') terminate early on the first mismatched byte, exposing cryptographic hashes/tokens to side-channel timing attacks.",
                                file=filepath,
                                line_start=idx + 1,
                                line_end=idx + 1,
                                code_snippet=line.strip(),
                                cwe_id="CWE-208",
                                evidence={
                                    "comparison_line": line.strip(),
                                    "vulnerability": "Early-exit string comparison leak"
                                },
                                recommendation="Use constant-time comparison such as crypto.timingSafeEqual() in Node.js or hmac.compare_digest() in Python.",
                                verification_status=VerificationStatus.UNVERIFIED,
                                reproduction_test=(
                                    "test('should use constant time comparison for signatures', () => {\n"
                                    "  expect(safeCompare(Buffer.from('secretA'), Buffer.from('secretB'))).toBe(false);\n"
                                    "});"
                                ),
                                suggested_fix_diff=(
                                    "--- a/" + filepath + "\n"
                                    "+++ b/" + filepath + "\n"
                                    "@@ -15,1 +15,1 @@\n"
                                    "- const isValid = token === expectedToken;\n"
                                    "+ const isValid = crypto.timingSafeEqual(Buffer.from(token), Buffer.from(expectedToken));"
                                ),
                                regression_risk="LOW",
                                blast_radius_nodes=["Auth Service", "Webhook Handler"]
                            )
                        )

        return findings
