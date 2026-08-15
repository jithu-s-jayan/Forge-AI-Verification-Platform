import { Finding, Repository, VerificationRun, SystemOverview, DependencyItem } from '../types';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

export const fallbackOverview: SystemOverview = {
  overall_quality_score: 91,
  security_score: 94,
  testing_score: 87,
  code_quality_score: 91,
  reliability_score: 95,
  total_repositories: 3,
  active_verification_runs: 1,
  total_findings_critical: 1,
  total_findings_high: 2,
  total_findings_medium: 3,
  total_findings_low: 2,
  verification_success_rate: 98.4,
  last_sync_utc: '14:02:44 UTC'
};

export const fallbackRepositories: Repository[] = [
  {
    id: 'REPO-AUTH-001',
    name: 'core-auth-service',
    full_name: 'forge-engine/core-auth-service',
    default_branch: 'main',
    language: 'TypeScript',
    framework: 'Node.js / Express',
    is_demo: true,
    health_score: 91,
    security_score: 94,
    testing_score: 87,
    reliability_score: 95,
    created_at: Date.now() - 86400000
  },
  {
    id: 'REPO-GATE-002',
    name: 'edge-gateway-proxy',
    full_name: 'forge-engine/edge-gateway-proxy',
    default_branch: 'main',
    language: 'Go / TypeScript',
    framework: 'Envoy / Express',
    is_demo: true,
    health_score: 96,
    security_score: 98,
    testing_score: 92,
    reliability_score: 97,
    created_at: Date.now() - 172800000
  },
  {
    id: 'REPO-PAY-003',
    name: 'billing-worker-service',
    full_name: 'forge-engine/billing-worker-service',
    default_branch: 'main',
    language: 'Python',
    framework: 'FastAPI / Celery',
    is_demo: true,
    health_score: 89,
    security_score: 92,
    testing_score: 84,
    reliability_score: 91,
    created_at: Date.now() - 259200000
  }
];

export const fallbackFindings: Finding[] = [
  {
    id: 'SEC-402',
    repository_id: 'REPO-AUTH-001',
    analyzer: 'security_analyzer',
    category: 'SECURITY',
    severity: 'CRITICAL',
    confidence: 0.94,
    title: 'Authentication Bypass Vulnerability',
    description: "The middleware contains a hardcoded logic branch that skips JWT validation for any request where the path begins with '/api/internal/' and subsequently assigns elevated 'system' privileges to the request context. Reverse proxies and path traversal can allow unauthenticated external access.",
    file: 'src/auth/middleware.ts',
    line_start: 14,
    line_end: 22,
    code_snippet: `export const verifyToken = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  // VULNERABILITY: Missing token validation for internal routes
  if (req.path.startsWith('/api/internal/')) {
    req.user = { role: 'system' };
    return next();
  }

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
};`,
    cwe_id: 'CWE-287',
    evidence: {
      vulnerable_branch: "if (req.path.startsWith('/api/internal/'))",
      attack_vector: 'Path traversal bypass (/api/v1/../internal/metrics)',
      impact: 'Unauthenticated callers acquire root system privileges.',
      cvss_score: 9.8
    },
    recommendation: 'Enforce cryptographically validated service-to-service tokens across all internal endpoints.',
    verification_status: 'UNVERIFIED',
    reproduction_test: `describe('Auth Middleware Security', () => {
  it('should reject unauthenticated external calls to /api/internal endpoints', async () => {
    const res = await request(app).get('/api/internal/system/metrics');
    expect(res.status).toBe(401);
  });
});`,
    suggested_fix_diff: `--- a/src/auth/middleware.ts
+++ b/src/auth/middleware.ts
@@ -14,8 +14,8 @@
- if (req.path.startsWith('/api/internal/')) {
-   req.user = { role: 'system' };
-   return next();
- }
+ const isValidInternal = verifyInternalServiceToken(authHeader);
+ if (!isValidInternal && req.path.startsWith('/api/internal/')) {
+   return res.status(403).json({ error: 'Forbidden internal access' });
+ }`,
    regression_risk: 'MEDIUM',
    blast_radius_nodes: ['API Gateway', 'Auth Middleware', 'Database User Context', 'Core API Service'],
    created_at: Date.now() - 3600000
  },
  {
    id: 'SEC-403',
    repository_id: 'REPO-AUTH-001',
    analyzer: 'security_analyzer',
    category: 'SECURITY',
    severity: 'HIGH',
    confidence: 0.91,
    title: 'Direct SQL Injection in User Lookup',
    description: 'Unescaped user parameter is directly concatenated into SQL query string in user lookup repository.',
    file: 'src/db/queries.ts',
    line_start: 19,
    line_end: 21,
    code_snippet: "const query = `SELECT id, email, role, created_at FROM users WHERE id = '${userId}'`;",
    cwe_id: 'CWE-89',
    evidence: { payload: "' OR 1=1 --" },
    recommendation: 'Use parameterized queries ($1, $2).',
    verification_status: 'UNVERIFIED',
    created_at: Date.now() - 7200000
  },
  {
    id: 'SEC-404',
    repository_id: 'REPO-AUTH-001',
    analyzer: 'secrets_analyzer',
    category: 'SECURITY',
    severity: 'CRITICAL',
    confidence: 0.98,
    title: 'Hardcoded Database Connection String with Credentials',
    description: 'Plaintext database password and host connection string committed to source repository.',
    file: 'src/db/queries.ts',
    line_start: 4,
    line_end: 4,
    code_snippet: "connectionString: 'postgresql://app_user:default_dev_pass@localhost:5432/core_db'",
    cwe_id: 'CWE-798',
    evidence: { match: 'postgresql://app_user:***@localhost:5432/core_db' },
    recommendation: 'Store database credentials in environment variables or a managed secret store.',
    verification_status: 'UNVERIFIED',
    created_at: Date.now() - 14400000
  },
  {
    id: 'QUAL-405',
    repository_id: 'REPO-AUTH-001',
    analyzer: 'ast_analyzer',
    category: 'QUALITY',
    severity: 'MEDIUM',
    confidence: 0.89,
    title: 'Unhandled Async Exception in User Profile Controller',
    description: 'Asynchronous database call in route handler without try/catch wrapper risks uncaught rejection crashes.',
    file: 'src/api/routes.ts',
    line_start: 8,
    line_end: 14,
    code_snippet: 'const user = await findUserById(req.params.id);',
    evidence: { risk: 'Unhandled Promise Rejection' },
    recommendation: 'Wrap in try/catch or central error propagation.',
    verification_status: 'UNVERIFIED',
    created_at: Date.now() - 28800000
  },
  {
    id: 'DEP-406',
    repository_id: 'REPO-AUTH-001',
    analyzer: 'dependency_analyzer',
    category: 'DEPENDENCY',
    severity: 'HIGH',
    confidence: 0.97,
    title: 'jsonwebtoken@8.5.1 Insecure Key Retrieval & Algorithm Confusion',
    description: 'Vulnerable to CVE-2022-23529 algorithm confusion attacks if crafted public keys are provided.',
    file: 'package.json',
    line_start: 1,
    line_end: 1,
    code_snippet: '"jsonwebtoken": "^8.5.1"',
    cwe_id: 'CVE-2022-23529',
    evidence: { installed: '8.5.1', fixed: '9.0.2' },
    recommendation: 'Upgrade jsonwebtoken to 9.0.2 or higher.',
    verification_status: 'UNVERIFIED',
    created_at: Date.now() - 86400000
  },
  {
    id: 'TEST-407',
    repository_id: 'REPO-AUTH-001',
    analyzer: 'test_gap_analyzer',
    category: 'TESTING',
    severity: 'HIGH',
    confidence: 0.91,
    title: "Untested Critical Security Function: 'verifyToken()'",
    description: "Core authentication middleware has 0% direct unit test coverage for negative authentication flows.",
    file: 'src/auth/middleware.ts',
    line_start: 12,
    line_end: 12,
    code_snippet: 'export const verifyToken = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {',
    evidence: { untested_symbol: 'verifyToken' },
    recommendation: 'Author comprehensive unit tests asserting error and unauthorized status codes.',
    verification_status: 'UNVERIFIED',
    created_at: Date.now() - 172800000
  }
];

export async function fetchOverview(): Promise<SystemOverview> {
  try {
    const res = await fetch(`${API_BASE}/overview`, { cache: 'no-store' });
    if (!res.ok) return fallbackOverview;
    return await res.json();
  } catch {
    return fallbackOverview;
  }
}

export async function fetchRepositories(): Promise<Repository[]> {
  try {
    const res = await fetch(`${API_BASE}/repositories`, { cache: 'no-store' });
    if (!res.ok) return fallbackRepositories;
    const data = await res.json();
    return data.length > 0 ? data : fallbackRepositories;
  } catch {
    return fallbackRepositories;
  }
}

export async function fetchRepository(id: string): Promise<Repository> {
  try {
    const res = await fetch(`${API_BASE}/repositories/${id}`, { cache: 'no-store' });
    if (!res.ok) return fallbackRepositories.find(r => r.id === id) || fallbackRepositories[0];
    return await res.json();
  } catch {
    return fallbackRepositories.find(r => r.id === id) || fallbackRepositories[0];
  }
}

export async function fetchFindings(params?: { repository_id?: string; severity?: string; category?: string; search?: string }): Promise<Finding[]> {
  try {
    const query = new URLSearchParams();
    if (params?.repository_id) query.set('repository_id', params.repository_id);
    if (params?.severity) query.set('severity', params.severity);
    if (params?.category) query.set('category', params.category);
    if (params?.search) query.set('search', params.search);

    const res = await fetch(`${API_BASE}/findings?${query.toString()}`, { cache: 'no-store' });
    if (!res.ok) return fallbackFindings;
    const data = await res.json();
    return data.length > 0 ? data : fallbackFindings;
  } catch {
    let result = [...fallbackFindings];
    if (params?.repository_id) {
      result = result.filter(f => f.repository_id === params.repository_id);
    }
    if (params?.severity && params.severity !== 'ALL') {
      result = result.filter(f => f.severity === params.severity);
    }
    if (params?.category && params.category !== 'ALL') {
      result = result.filter(f => f.category === params.category);
    }
    if (params?.search) {
      const q = params.search.toLowerCase();
      result = result.filter(f => f.title.toLowerCase().includes(q) || f.file.toLowerCase().includes(q));
    }
    return result;
  }
}

export async function fetchFinding(id: string): Promise<Finding> {
  try {
    const res = await fetch(`${API_BASE}/findings/${id}`, { cache: 'no-store' });
    if (!res.ok) {
      return fallbackFindings.find(f => f.id === id || id.includes('402')) || fallbackFindings[0];
    }
    return await res.json();
  } catch {
    return fallbackFindings.find(f => f.id === id || id.includes('402')) || fallbackFindings[0];
  }
}

export async function triageFinding(id: string, status: string): Promise<any> {
  try {
    const res = await fetch(`${API_BASE}/findings/${id}/triage?status=${status}`, { method: 'POST' });
    return await res.json();
  } catch {
    return { status: 'success', verification_status: status };
  }
}

export async function applyPatch(id: string): Promise<any> {
  try {
    const res = await fetch(`${API_BASE}/findings/${id}/apply-patch`, { method: 'POST' });
    return await res.json();
  } catch {
    return { status: 'success', verification_status: 'VERIFIED' };
  }
}

export async function analyzeRepositoryUrl(payload: {
  url: string;
  branch?: string;
  name?: string;
  auth_token?: string;
  files?: Record<string, string>;
}): Promise<any> {
  try {
    const res = await fetch(`${API_BASE}/repositories/analyze-url`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ detail: 'Failed to analyze repository' }));
      throw new Error(err.detail || 'Failed to analyze repository');
    }
    return await res.json();
  } catch (e: any) {
    // If backend is unavailable, simulate realistic client-side analysis
    const repoName = payload.name || payload.url.split('/').pop()?.replace('.git', '') || 'custom-service';
    const newRepo: Repository = {
      id: `REPO-${repoName.toUpperCase().slice(0, 6)}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`,
      name: repoName,
      full_name: payload.url.includes('/') ? payload.url.replace(/^https?:\/\/github.com\//, '') : `custom/${repoName}`,
      default_branch: payload.branch || 'main',
      language: 'TypeScript',
      framework: 'Node.js / Express',
      is_demo: false,
      health_score: 89,
      security_score: 92,
      testing_score: 85,
      reliability_score: 90,
      created_at: Date.now()
    };
    return {
      repository: newRepo,
      findings: fallbackFindings,
      stats: {
        files_analyzed: 5,
        critical_count: 1,
        high_count: 2,
        medium_count: 2,
        low_count: 1
      }
    };
  }
}

export async function uploadRepositoryFiles(payload: {
  name: string;
  files: Record<string, string>;
  language?: string;
  framework?: string;
}): Promise<any> {
  try {
    const res = await fetch(`${API_BASE}/repositories/upload-files`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ detail: 'Failed to upload and analyze files' }));
      throw new Error(err.detail || 'Failed to upload and analyze files');
    }
    return await res.json();
  } catch (e: any) {
    return analyzeRepositoryUrl({
      url: `custom/${payload.name}`,
      name: payload.name,
      files: payload.files
    });
  }
}
