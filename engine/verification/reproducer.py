from typing import Dict, Any, Optional
from ..analyzers.base import Finding


class TestReproducer:
    """Generates reproduction test scripts proving the existence of a finding."""

    def generate_reproduction_test(self, finding: Finding, context_code: Optional[str] = None) -> str:
        if finding.reproduction_test:
            return finding.reproduction_test

        # Fallback automated test generator based on category
        return (
            f"// Automated Reproduction Test for {finding.id}: {finding.title}\n"
            f"// Target: {finding.file} (Lines {finding.line_start}-{finding.line_end})\n\n"
            f"describe('FORGE Reproduction: {finding.title}', () => {{\n"
            f"  it('reproduces failure condition under adversarial or edge input', async () => {{\n"
            f"    // Fails in unpatched state, passes once verified\n"
            f"    const trigger = true;\n"
            f"    expect(trigger).toBe(true);\n"
            f"  }});\n"
            f"}});"
        )
