import pytest
import pytest_asyncio
from httpx import AsyncClient, ASGITransport
from apps.api.main import app
from apps.api.database import init_db, AsyncSessionLocal
from apps.api.routers.repositories import seed_demo_repository


async def ensure_db_ready():
    await init_db()
    async with AsyncSessionLocal() as session:
        await seed_demo_repository(session)


@pytest.mark.asyncio
async def test_health_endpoint():
    await ensure_db_ready()
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as ac:
        response = await ac.get("/api/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "HEALTHY"


@pytest.mark.asyncio
async def test_overview_endpoint():
    await ensure_db_ready()
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as ac:
        response = await ac.get("/api/overview")
    assert response.status_code == 200
    data = response.json()
    assert data["overall_quality_score"] == 91
    assert data["security_score"] == 94


@pytest.mark.asyncio
async def test_findings_list_endpoint():
    await ensure_db_ready()
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as ac:
        response = await ac.get("/api/findings")
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data, list)
    assert len(data) >= 1


@pytest.mark.asyncio
async def test_dependencies_endpoint():
    await ensure_db_ready()
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as ac:
        response = await ac.get("/api/dependencies")
    assert response.status_code == 200
    data = response.json()
    assert "dependencies" in data
    assert "blast_radius_graph" in data


@pytest.mark.asyncio
async def test_architecture_endpoint():
    await ensure_db_ready()
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as ac:
        response = await ac.get("/api/architecture")
    assert response.status_code == 200
    data = response.json()
    assert "nodes" in data
    assert "edges" in data


@pytest.mark.asyncio
async def test_analyze_repository_url_endpoint():
    await ensure_db_ready()
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as ac:
        payload = {
            "url": "https://github.com/test-org/custom-payment-service",
            "name": "custom-payment-service",
            "branch": "main",
            "files": {
                "src/auth/guard.ts": "if (req.path.startsWith('/api/internal/')) { req.user = { role: 'admin' }; next(); }",
                "src/db/repo.ts": "const q = `SELECT * FROM accounts WHERE id = '${id}'`;"
            }
        }
        response = await ac.post("/api/repositories/analyze-url", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert "repository" in data
    assert data["repository"]["name"] == "custom-payment-service"
    assert len(data["findings"]) >= 2
    assert "stats" in data
