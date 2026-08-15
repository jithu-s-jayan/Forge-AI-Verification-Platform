# Contributing to FORGE AI

Thank you for your interest in contributing to FORGE AI Verification Platform!

## Development Guidelines
1. **Branch Naming**: `feat/verification-improvement`, `fix/analyzer-edge-case`
2. **Code Standards**:
   - Python: Flake8, Black, Pydantic V2, Async SQLAlchemy
   - TypeScript / React: Next.js 14 App Router, Tailwind CSS, Stitch Design Tokens
3. **Verification Policy**:
   - Every analyzer must include negative and positive unit tests in `tests/backend/`.
   - Every fix synthesizer must generate valid unified diffs with 0 syntax errors.

## Running Tests Before Submitting PR
```bash
python -m pytest tests/backend
npm run build --prefix apps/web
```
