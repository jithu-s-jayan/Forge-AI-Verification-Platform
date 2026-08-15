import re
import uuid
from typing import List, Dict
from .base import BaseAnalyzer, Finding, FindingCategory, FindingSeverity, VerificationStatus, AnalysisContext


class ASTAnalyzer(BaseAnalyzer):
    name = "ast_analyzer"
    category = FindingCategory.QUALITY

    async def analyze(self, files: Dict[str, str], context: AnalysisContext) -> List[Finding]:
        findings: List[Finding] = []

        for filepath, content in files.items():
            lines = content.splitlines()

            # 1. Unhandled Promise Rejections / Missing catch or try-catch in async operations
            for idx, line in enumerate(lines):
                if ("async function" in line or "async (" in line or "async ()" in line) and "{" in line:
                    body = "\n".join(lines[idx:min(len(lines), idx + 25)])
                    if "await " in body and "try {" not in body and "try:" not in body and ".catch(" not in body:
                        findings.append(
                            Finding(
                                id=f"QUAL-{uuid.uuid4().hex[:6].upper()}",
                                analyzer=self.name,
                                category=FindingCategory.QUALITY,
                                severity=FindingSeverity.MEDIUM,
                                confidence=0.89,
                                title="Unhandled Async Exception / Missing Error Boundary",
                                description=f"Asynchronous operation in '{filepath}' awaits external call without a local try/catch block, risking uncaught promise rejection crashes in production.",
                                file=filepath,
                                line_start=idx + 1,
                                line_end=min(len(lines), idx + 10),
                                code_snippet=line.strip(),
                                evidence={
                                    "signature": line.strip(),
                                    "risk": "Unhandled Promise Rejection leading to Node process crash or 500 unhandled internal errors"
                                },
                                recommendation="Wrap the await statement in a try/catch block with structured error handling or pass errors downstream to the central error middleware.",
                                verification_status=VerificationStatus.UNVERIFIED,
                                reproduction_test=(
                                    "test('should handle network exception gracefully without crashing', async () => {\n"
                                    "  mockFetch.mockRejectedValueOnce(new Error('Connection reset'));\n"
                                    "  const result = await handleDataFetch();\n"
                                    "  expect(result.success).toBe(false);\n"
                                    "});"
                                ),
                                suggested_fix_diff=(
                                    f"--- a/{filepath}\n"
                                    f"+++ b/{filepath}\n"
                                    f"@@ -{idx+1},5 +{idx+1},9 @@\n"
                                    f"- async function {line.strip()} {{\n"
                                    f"-   const data = await remoteCall();\n"
                                    f"+ async function {line.strip()} {{\n"
                                    f"+   try {{\n"
                                    f"+     const data = await remoteCall();\n"
                                    f"+   }} catch (err) {{\n"
                                    f"+     logger.error('Failed remote call', err);\n"
                                    f"+     return {{ success: false, error: err.message }};\n"
                                    f"+   }}"
                                ),
                                regression_risk="LOW",
                                blast_radius_nodes=["Async Handler", "API Router"]
                            )
                        )
                        break

            # 2. Dangerous Prototype Pollution via Object.assign / Deep Merge without __proto__ filtering
            for idx, line in enumerate(lines):
                if "Object.assign(target, src)" in line or "target[key] = src[key]" in line or "[key] = val" in line:
                    if "__proto__" not in content and "constructor" not in content:
                        findings.append(
                            Finding(
                                id=f"QUAL-{uuid.uuid4().hex[:6].upper()}",
                                analyzer=self.name,
                                category=FindingCategory.SECURITY,
                                severity=FindingSeverity.HIGH,
                                confidence=0.87,
                                title="Prototype Pollution via Unfiltered Property Merging",
                                description="Deep merge or property copy logic does not filter dangerous keys like '__proto__' or 'constructor.prototype', enabling object prototype tampering.",
                                file=filepath,
                                line_start=idx + 1,
                                line_end=idx + 3,
                                code_snippet=line.strip(),
                                cwe_id="CWE-1321",
                                evidence={"vulnerable_statement": line.strip()},
                                recommendation="Sanitize keys before setting properties or use Object.create(null) to avoid prototype pollution vectors.",
                                verification_status=VerificationStatus.UNVERIFIED,
                                reproduction_test=(
                                    "test('should prevent pollution of Object.prototype', () => {\n"
                                    "  mergeObjects({}, JSON.parse('{\"__proto__\": {\"polluted\": true}}'));\n"
                                    "  expect({}.polluted).toBeUndefined();\n"
                                    "});"
                                ),
                                suggested_fix_diff=(
                                    f"--- a/{filepath}\n"
                                    f"+++ b/{filepath}\n"
                                    f"@@ -{idx+1},2 +{idx+1},4 @@\n"
                                    f"- target[key] = src[key];\n"
                                    f"+ if (key === '__proto__' || key === 'constructor') continue;\n"
                                    f"+ target[key] = src[key];"
                                ),
                                regression_risk="LOW",
                                blast_radius_nodes=["Data Transform Utility", "Payload Parser"]
                            )
                        )

            # 3. Missing return on next() / multiple response headers sent
            for idx, line in enumerate(lines):
                if re.search(r"res\.(?:status|json|send)\(.*\);", line) and idx + 1 < len(lines):
                    next_line = lines[idx + 1].strip()
                    if next_line.startswith("next(") and not line.strip().startswith("return "):
                        findings.append(
                            Finding(
                                id=f"QUAL-{uuid.uuid4().hex[:6].upper()}",
                                analyzer=self.name,
                                category=FindingCategory.QUALITY,
                                severity=FindingSeverity.MEDIUM,
                                confidence=0.92,
                                title="ERR_HTTP_HEADERS_SENT: Dual Response and Next Call",
                                description="Middleware triggers res.status().json() and subsequently calls next() without a return statement, causing 'Cannot set headers after they are sent to the client' crashes.",
                                file=filepath,
                                line_start=idx + 1,
                                line_end=idx + 2,
                                code_snippet=f"{line.strip()}\n{next_line}",
                                evidence={"code_flow": f"Line {idx+1}: {line.strip()} -> Line {idx+2}: {next_line}"},
                                recommendation="Prepend 'return' before sending the response or omit calling next() when sending early error terminations.",
                                verification_status=VerificationStatus.UNVERIFIED,
                                reproduction_test=(
                                    "test('should terminate middleware pipeline when sending response', async () => {\n"
                                    "  const res = await request(app).get('/unauthorized');\n"
                                    "  expect(res.headersSent).toBe(true);\n"
                                    "});"
                                ),
                                suggested_fix_diff=(
                                    f"--- a/{filepath}\n"
                                    f"+++ b/{filepath}\n"
                                    f"@@ -{idx+1},2 +{idx+1},2 @@\n"
                                    f"- res.status(401).json({{ error: 'Unauthorized' }});\n"
                                    f"- next();\n"
                                    f"+ return res.status(401).json({{ error: 'Unauthorized' }});"
                                ),
                                regression_risk="LOW",
                                blast_radius_nodes=["Auth Middleware", "Express Router"]
                            )
                        )

        return findings
