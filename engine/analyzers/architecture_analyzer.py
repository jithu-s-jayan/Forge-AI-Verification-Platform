import re
import uuid
from typing import List, Dict
from .base import BaseAnalyzer, Finding, FindingCategory, FindingSeverity, VerificationStatus, AnalysisContext


class ArchitectureAnalyzer(BaseAnalyzer):
    name = "architecture_analyzer"
    category = FindingCategory.ARCHITECTURE

    async def analyze(self, files: Dict[str, str], context: AnalysisContext) -> List[Finding]:
        findings: List[Finding] = []

        # 1. Circular dependency detection across files
        import_map = {}
        for filepath, content in files.items():
            if filepath.endswith((".ts", ".js", ".py")):
                imports = []
                for line in content.splitlines():
                    # Match import ... from './xyz'
                    m = re.search(r"from\s+['\"](\.\.?/[^'\"]+)['\"]", line) or re.search(r"require\(['\"](\.\.?/[^'\"]+)['\"]", line)
                    if m:
                        imports.append(m.group(1))
                import_map[filepath] = imports

        # Check simple 2-node cyclic imports
        for file_a, imports_a in import_map.items():
            for imp in imports_a:
                # Resolve relative import target roughly
                target_file = imp.split("/")[-1]
                for file_b, imports_b in import_map.items():
                    if target_file in file_b and file_a != file_b:
                        file_a_base = file_a.split("/")[-1].split(".")[0]
                        if any(file_a_base in imp_b for imp_b in imports_b):
                            findings.append(
                                Finding(
                                    id=f"ARCH-{uuid.uuid4().hex[:6].upper()}",
                                    analyzer=self.name,
                                    category=FindingCategory.ARCHITECTURE,
                                    severity=FindingSeverity.MEDIUM,
                                    confidence=0.90,
                                    title=f"Circular Module Dependency: '{file_a}' ↔ '{file_b}'",
                                    description=f"Direct cyclic dependency detected between '{file_a}' and '{file_b}'. Circular dependencies cause initialization order bugs and tight coupling.",
                                    file=file_a,
                                    line_start=1,
                                    line_end=1,
                                    code_snippet=f"// {file_a} imports {file_b} while {file_b} imports {file_a}",
                                    evidence={
                                        "node_a": file_a,
                                        "node_b": file_b,
                                        "risk": "Runtime ReferenceError during module initialization"
                                    },
                                    recommendation="Extract shared types or utilities to a separate neutral module (e.g. 'types.ts' or 'common.ts') to break the dependency cycle.",
                                    verification_status=VerificationStatus.UNVERIFIED,
                                    reproduction_test=(
                                        "test('should cleanly resolve modules without circular initialization loops', () => {\n"
                                        "  expect(() => require('./" + file_a + "')).not.toThrow();\n"
                                        "});"
                                    ),
                                    suggested_fix_diff=(
                                        f"--- a/{file_a}\n"
                                        f"+++ b/{file_a}\n"
                                        f"@@ -1,1 +1,1 @@\n"
                                        f"- import {{ SharedType }} from './{file_b}';\n"
                                        f"+ import {{ SharedType }} from './types';"
                                    ),
                                    regression_risk="LOW",
                                    blast_radius_nodes=[file_a, file_b, "Dependency Graph"]
                                )
                            )
                            break

        return findings
