import pytest
from engine.analyzers.security_analyzer import SecurityAnalyzer
from engine.analyzers.ast_analyzer import ASTAnalyzer
from engine.analyzers.secrets_analyzer import SecretsAnalyzer
from engine.analyzers.dependency_analyzer import DependencyAnalyzer
from engine.analyzers.test_gap_analyzer import TestGapAnalyzer
from engine.analyzers.base import AnalysisContext, FindingCategory, FindingSeverity


@pytest.mark.asyncio
async def test_security_analyzer_detects_auth_bypass():
    analyzer = SecurityAnalyzer()
    files = {
        "src/auth/middleware.ts": """
        export const verifyToken = (req, res, next) => {
          if (req.path.startsWith('/api/internal/')) {
            req.user = { role: 'system' };
            return next();
          }
        };
        """
    }
    context = AnalysisContext(repository_id="TEST-1", repository_name="test-repo")
    findings = await analyzer.analyze(files, context)

    assert len(findings) >= 1
    bypass_finding = next((f for f in findings if f.cwe_id == "CWE-287"), None)
    assert bypass_finding is not None
    assert bypass_finding.severity == FindingSeverity.CRITICAL
    assert bypass_finding.category == FindingCategory.SECURITY
    assert bypass_finding.confidence >= 0.90


@pytest.mark.asyncio
async def test_security_analyzer_detects_sql_injection():
    analyzer = SecurityAnalyzer()
    files = {
        "src/db/queries.ts": """
        export async function getUser(id) {
          const query = `SELECT * FROM users WHERE id = '${id}'`;
          return db.query(query);
        }
        """
    }
    context = AnalysisContext(repository_id="TEST-2", repository_name="test-repo")
    findings = await analyzer.analyze(files, context)

    sqli_finding = next((f for f in findings if f.cwe_id == "CWE-89"), None)
    assert sqli_finding is not None
    assert sqli_finding.severity == FindingSeverity.HIGH


@pytest.mark.asyncio
async def test_secrets_analyzer_detects_credentials():
    analyzer = SecretsAnalyzer()
    files = {
        "src/config/db.ts": "const dbUrl = 'postgresql://admin:supersecretpassword@localhost:5432/proddb';"
    }
    context = AnalysisContext(repository_id="TEST-3", repository_name="test-repo")
    findings = await analyzer.analyze(files, context)

    assert len(findings) >= 1
    assert any("Database Connection" in f.title for f in findings)


@pytest.mark.asyncio
async def test_dependency_analyzer_detects_vulnerable_packages():
    analyzer = DependencyAnalyzer()
    files = {
        "package.json": '{"dependencies": {"jsonwebtoken": "^8.5.1", "axios": "^0.21.1"}}'
    }
    context = AnalysisContext(repository_id="TEST-4", repository_name="test-repo")
    findings = await analyzer.analyze(files, context)

    assert len(findings) == 2
    assert any("jsonwebtoken" in f.title for f in findings)
    assert any("axios" in f.title for f in findings)
