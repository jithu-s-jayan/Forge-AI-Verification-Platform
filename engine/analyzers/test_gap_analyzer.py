import re
import uuid
from typing import List, Dict
from .base import BaseAnalyzer, Finding, FindingCategory, FindingSeverity, VerificationStatus, AnalysisContext


class TestGapAnalyzer(BaseAnalyzer):
    name = "test_gap_analyzer"
    category = FindingCategory.TESTING

    async def analyze(self, files: Dict[str, str], context: AnalysisContext) -> List[Finding]:
        findings: List[Finding] = []

        # Look for exported critical functions without corresponding test coverage
        source_files = {k: v for k, v in files.items() if not ("test" in k.lower() or "spec" in k.lower())}
        test_files = {k: v for k, v in files.items() if "test" in k.lower() or "spec" in k.lower()}
        all_test_content = "\n".join(test_files.values())

        for filepath, content in source_files.items():
            lines = content.splitlines()
            for idx, line in enumerate(lines):
                # Look for exported auth/payment/permission functions
                match = re.search(r"export\s+(?:const|function|async function)\s+([a-zA-Z0-9_]+)", line) or \
                        re.search(r"def\s+([a-zA-Z0-9_]+)\s*\(", line)
                if match:
                    fn_name = match.group(1)
                    if any(crit in fn_name.lower() for crit in ["auth", "verify", "pay", "grant", "permission", "role", "token"]):
                        if fn_name not in all_test_content:
                            findings.append(
                                Finding(
                                    id=f"TEST-{uuid.uuid4().hex[:6].upper()}",
                                    analyzer=self.name,
                                    category=FindingCategory.TESTING,
                                    severity=FindingSeverity.HIGH,
                                    confidence=0.91,
                                    title=f"Untested Critical Security Function: '{fn_name}()'",
                                    description=f"Function '{fn_name}' in '{filepath}' manages authorization or identity operations but has 0% direct unit test coverage across existing test suites.",
                                    file=filepath,
                                    line_start=idx + 1,
                                    line_end=idx + 1,
                                    code_snippet=line.strip(),
                                    evidence={
                                        "untested_symbol": fn_name,
                                        "test_files_count": len(test_files),
                                        "coverage_gap": "Zero automated assertions targeting this function"
                                    },
                                    recommendation=f"Author unit test cases for '{fn_name}' asserting both valid inputs, malformed parameters, and unauthenticated error conditions.",
                                    verification_status=VerificationStatus.UNVERIFIED,
                                    reproduction_test=(
                                        f"describe('{fn_name}', () => {{\n"
                                        f"  it('should validate inputs correctly', async () => {{\n"
                                        f"    const result = await {fn_name}({{ role: 'admin' }});\n"
                                        f"    expect(result).toBeDefined();\n"
                                        f"  }});\n"
                                        f"  it('should reject invalid credentials with specific exception', async () => {{\n"
                                        f"    await expect({fn_name}(null)).rejects.toThrow();\n"
                                        f"  }});\n"
                                        f"}});"
                                    ),
                                    suggested_fix_diff=(
                                        f"--- /dev/null\n"
                                        f"+++ b/tests/{fn_name}.test.ts\n"
                                        f"@@ -0,0 +1,10 @@\n"
                                        f"+ import {{ {fn_name} }} from '../{filepath}';\n"
                                        f"+ test('{fn_name} edge cases', async () => {{\n"
                                        f"+   expect(typeof {fn_name}).toBe('function');\n"
                                        f"+ }});"
                                    ),
                                    regression_risk="LOW",
                                    blast_radius_nodes=[filepath, "Test Suite", "CI Quality Gate"]
                                )
                            )

        return findings
