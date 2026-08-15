from fastapi import APIRouter

router = APIRouter(prefix="/architecture", tags=["Architecture"])


@router.get("")
async def get_architecture_graph():
    """Returns the inferred system architecture topology and React Flow graph nodes."""
    return {
        "repository": "core-auth-service",
        "topology_type": "Microservice Boundary with Central Auth",
        "health_score": 94,
        "nodes": [
            {
                "id": "node-client",
                "type": "input",
                "data": {
                    "label": "Next.js Web Client",
                    "role": "Frontend / SPA",
                    "tech": "React 18 / TypeScript",
                    "status": "healthy",
                    "health": 98
                },
                "position": {"x": 50, "y": 180}
            },
            {
                "id": "node-gateway",
                "data": {
                    "label": "API Gateway Proxy",
                    "role": "Reverse Proxy & TLS Termination",
                    "tech": "Envoy / NGINX",
                    "status": "healthy",
                    "health": 96
                },
                "position": {"x": 280, "y": 180}
            },
            {
                "id": "node-auth",
                "data": {
                    "label": "Auth Middleware",
                    "role": "JWT Verification & RBAC",
                    "tech": "Express / Node.js",
                    "status": "warning",
                    "health": 88,
                    "active_findings": 1
                },
                "position": {"x": 520, "y": 100}
            },
            {
                "id": "node-core-api",
                "data": {
                    "label": "Core API Service",
                    "role": "Business Logic & Routing",
                    "tech": "Node.js / Express",
                    "status": "healthy",
                    "health": 92
                },
                "position": {"x": 520, "y": 260}
            },
            {
                "id": "node-db",
                "type": "output",
                "data": {
                    "label": "PostgreSQL Primary",
                    "role": "Relational Persistence",
                    "tech": "PostgreSQL 16",
                    "status": "healthy",
                    "health": 99
                },
                "position": {"x": 780, "y": 180}
            },
            {
                "id": "node-worker",
                "type": "output",
                "data": {
                    "label": "Background Async Worker",
                    "role": "Job Processing & Telemetry",
                    "tech": "Python Celery / Redis",
                    "status": "healthy",
                    "health": 95
                },
                "position": {"x": 780, "y": 320}
            }
        ],
        "edges": [
            {"id": "e-client-gw", "source": "node-client", "target": "node-gateway", "animated": True, "style": {"stroke": "#b5e3cd"}},
            {"id": "e-gw-auth", "source": "node-gateway", "target": "node-auth", "animated": True, "style": {"stroke": "#fdb786"}},
            {"id": "e-gw-core", "source": "node-gateway", "target": "node-core-api", "style": {"stroke": "#b5e3cd"}},
            {"id": "e-auth-core", "source": "node-auth", "target": "node-core-api", "style": {"stroke": "#8b938d"}},
            {"id": "e-core-db", "source": "node-core-api", "target": "node-db", "style": {"stroke": "#b5e3cd"}},
            {"id": "e-core-worker", "source": "node-core-api", "target": "node-worker", "style": {"stroke": "#8b938d"}}
        ]
    }
