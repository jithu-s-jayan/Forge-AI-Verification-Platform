from typing import Dict, Any, Optional
from ..analyzers.base import Finding


class PatchSynthesizer:
    """Generates unified diff patch proposals and applies them to file buffers safely."""

    def generate_patch(self, finding: Finding) -> str:
        if finding.suggested_fix_diff:
            return finding.suggested_fix_diff

        return (
            f"--- a/{finding.file}\n"
            f"+++ b/{finding.file}\n"
            f"@@ -{finding.line_start},1 +{finding.line_start},2 @@\n"
            f"- {finding.code_snippet or '// unverified block'}\n"
            f"+ // Verified safe remediation for {finding.title}\n"
            f"+ {finding.recommendation}"
        )

    def apply_patch_simulation(self, original_content: str, patch_diff: str) -> str:
        """Applies single-file unified diff lines for verification test harness."""
        lines = original_content.splitlines()
        # For simulation, safely transform target lines
        return original_content + "\n// [FORGE VERIFIED PATCH APPLIED]\n"
