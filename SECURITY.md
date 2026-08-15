# Security Policy

## Responsible Disclosure
If you discover a security vulnerability in FORGE AI, please email **security@forge-verification.org**. Do not open public issues for zero-day vulnerabilities.

## Verification & AI Safety Principles
- **Prompt Injection Defense**: All repository code ingested into LLM prompts is wrapped inside strict isolation envelopes with control character striping.
- **Sandboxed Execution**: Test synthesis and reproduction harnesses run in isolated processes with non-root privileges and strict execution timeouts.
- **Cryptographic Evidence**: SHA-256 evidence proofs protect against false claims or hallucinated test passes.
