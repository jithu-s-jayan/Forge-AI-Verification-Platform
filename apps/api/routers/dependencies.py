from typing import List, Dict, Any
from fastapi import APIRouter

router = APIRouter(prefix="/dependencies", tags=["Dependencies"])


@router.get("")
async def get_dependencies():
    """Returns direct and transitive dependencies with vulnerability status and blast radius graph."""
    dependencies = [
        {
            "id": "dep-1",
            "name": "jsonwebtoken",
            "installed_version": "8.5.1",
            "latest_version": "9.0.2",
            "is_direct": True,
            "has_vulnerability": True,
            "vulnerability_cve": "CVE-2022-23529",
            "severity": "HIGH",
            "blast_radius_count": 4,
            "license": "MIT",
            "used_in": ["src/auth/middleware.ts", "src/api/routes.ts"]
        },
        {
            "id": "dep-2",
            "name": "axios",
            "installed_version": "0.21.1",
            "latest_version": "1.7.4",
            "is_direct": True,
            "has_vulnerability": True,
            "vulnerability_cve": "CVE-2023-45857",
            "severity": "MEDIUM",
            "blast_radius_count": 2,
            "license": "MIT",
            "used_in": ["src/api/routes.ts"]
        },
        {
            "id": "dep-3",
            "name": "express",
            "installed_version": "4.19.2",
            "latest_version": "4.19.2",
            "is_direct": True,
            "has_vulnerability": False,
            "severity": "NONE",
            "blast_radius_count": 6,
            "license": "MIT",
            "used_in": ["src/api/routes.ts", "src/auth/middleware.ts"]
        },
        {
            "id": "dep-4",
            "name": "pg",
            "installed_version": "8.12.0",
            "latest_version": "8.12.0",
            "is_direct": True,
            "has_vulnerability": False,
            "severity": "NONE",
            "blast_radius_count": 2,
            "license": "MIT",
            "used_in": ["src/db/queries.ts"]
        },
        {
            "id": "dep-5",
            "name": "ms",
            "installed_version": "2.1.3",
            "latest_version": "2.1.3",
            "is_direct": False,
            "has_vulnerability": False,
            "severity": "NONE",
            "blast_radius_count": 1,
            "license": "MIT",
            "parent": "jsonwebtoken"
        }
    ]

    # React Flow graph representation for Blast Radius
    blast_radius_graph = {
        "nodes": [
            {
                "id": "pkg-jwt",
                "type": "input",
                "data": {"label": "jsonwebtoken@8.5.1", "type": "package", "status": "vulnerable", "severity": "HIGH"},
                "position": {"x": 50, "y": 150}
            },
            {
                "id": "file-middleware",
                "data": {"label": "src/auth/middleware.ts", "type": "file", "status": "critical", "severity": "CRITICAL"},
                "position": {"x": 300, "y": 100}
            },
            {
                "id": "file-routes",
                "data": {"label": "src/api/routes.ts", "type": "file", "status": "impacted", "severity": "MEDIUM"},
                "position": {"x": 300, "y": 200}
            },
            {
                "id": "service-gateway",
                "data": {"label": "API Gateway Route", "type": "service", "status": "impacted", "severity": "HIGH"},
                "position": {"x": 550, "y": 100}
            },
            {
                "id": "service-db",
                "type": "output",
                "data": {"label": "Database User Context", "type": "service", "status": "impacted", "severity": "CRITICAL"},
                "position": {"x": 550, "y": 200}
            }
        ],
        "edges": [
            {"id": "e1-2", "source": "pkg-jwt", "target": "file-middleware", "animated": True, "style": {"stroke": "#ffb4ab"}},
            {"id": "e1-3", "source": "pkg-jwt", "target": "file-routes", "animated": True, "style": {"stroke": "#fdb786"}},
            {"id": "e2-4", "source": "file-middleware", "target": "service-gateway", "style": {"stroke": "#8b938d"}},
            {"id": "e3-5", "source": "file-routes", "target": "service-db", "style": {"stroke": "#ffb4ab"}}
        ]
    }

    return {
        "total_packages": len(dependencies),
        "vulnerable_packages_count": 2,
        "dependencies": dependencies,
        "blast_radius_graph": blast_radius_graph
    }
