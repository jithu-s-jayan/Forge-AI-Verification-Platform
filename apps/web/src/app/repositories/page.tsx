'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { FolderGit2, GitBranch, ShieldCheck, Activity, Search, FileCode, CheckCircle2 } from 'lucide-react';

export default function RepositoriesPage() {
  const [selectedRepo, setSelectedRepo] = useState('REPO-AUTH-001');

  const repos = [
    {
      id: 'REPO-AUTH-001',
      name: 'core-auth-service',
      full_name: 'forge-engine/core-auth-service',
      branch: 'main',
      lang: 'TypeScript',
      framework: 'Node.js / Express',
      health: 91,
      findings_count: 5,
      files: [
        'src/auth/middleware.ts',
        'src/db/queries.ts',
        'src/api/routes.ts',
        'tests/auth.test.ts',
        'package.json'
      ]
    },
    {
      id: 'REPO-GATE-002',
      name: 'edge-gateway-proxy',
      full_name: 'forge-engine/edge-gateway-proxy',
      branch: 'main',
      lang: 'Go / TypeScript',
      framework: 'Envoy / Express',
      health: 96,
      findings_count: 1,
      files: [
        'cmd/gateway/main.go',
        'pkg/proxy/router.go',
        'pkg/tls/cert.go'
      ]
    },
    {
      id: 'REPO-PAY-003',
      name: 'billing-worker-service',
      full_name: 'forge-engine/billing-worker-service',
      branch: 'main',
      lang: 'Python',
      framework: 'FastAPI / Celery',
      health: 89,
      findings_count: 2,
      files: [
        'workers/tasks.py',
        'api/payment_gateway.py',
        'requirements.txt'
      ]
    }
  ];

  const currentRepo = repos.find(r => r.id === selectedRepo) || repos[0];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#293130] pb-4">
        <div>
          <h1 className="text-2xl font-bold text-[#e2e3e0] tracking-tight">Connected Repositories</h1>
          <p className="text-xs text-[#8b938d] mt-1">
            Manage repository snapshots, branch indexing, and verification coverage.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/verification"
            className="bg-[#b5e3cd] text-[#002116] hover:bg-[#bfedd7] text-xs font-mono font-bold px-3.5 py-1.5 rounded transition-all"
          >
            + Ingest New Repository
          </Link>
        </div>
      </div>

      {/* Repositories Split-View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Repo Cards (Left 5 cols) */}
        <div className="lg:col-span-5 space-y-3">
          {repos.map(r => (
            <div
              key={r.id}
              onClick={() => setSelectedRepo(r.id)}
              className={`p-4 rounded-lg border cursor-pointer transition-all ${
                selectedRepo === r.id
                  ? 'bg-[#171D1D] border-[#b5e3cd] shadow-[0_0_12px_rgba(181,227,205,0.08)]'
                  : 'bg-[#121718] border-[#293130] hover:bg-[#171D1D]'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <FolderGit2 className={`w-4 h-4 ${selectedRepo === r.id ? 'text-[#b5e3cd]' : 'text-[#8b938d]'}`} />
                  <span className="text-xs font-bold text-[#e2e3e0]">{r.name}</span>
                </div>
                <span className="text-[10px] font-mono bg-[#0D1112] border border-[#293130] px-2 py-0.5 rounded text-[#8b938d]">
                  {r.lang}
                </span>
              </div>

              <div className="flex items-center justify-between text-xs font-mono text-[#8b938d]">
                <div className="flex items-center gap-1">
                  <GitBranch className="w-3 h-3" />
                  <span>{r.branch}</span>
                </div>
                <div>
                  Score: <span className="text-[#b5e3cd] font-bold">{r.health}/100</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Repository File Tree & Inspector (Right 7 cols) */}
        <div className="lg:col-span-7 bg-[#171D1D] border border-[#293130] rounded-lg p-5 flex flex-col justify-between min-h-[420px]">
          <div>
            <div className="flex items-center justify-between border-b border-[#293130] pb-3 mb-4">
              <div>
                <h2 className="text-sm font-bold text-[#e2e3e0]">{currentRepo.full_name}</h2>
                <div className="text-xs font-mono text-[#8b938d] mt-0.5">Framework: {currentRepo.framework}</div>
              </div>
              <Link
                href="/verification"
                className="text-xs font-mono bg-[#b5e3cd] text-[#002116] hover:bg-[#bfedd7] px-3 py-1.5 rounded font-bold transition-colors"
              >
                Start Verification Run
              </Link>
            </div>

            <div className="space-y-2 font-mono text-xs">
              <div className="text-[#8b938d] text-[11px] mb-2 uppercase">Indexed Source Manifest:</div>
              {currentRepo.files.map((file, idx) => (
                <div
                  key={idx}
                  className="p-2.5 bg-[#121718] border border-[#293130] rounded flex items-center justify-between hover:border-[#b5e3cd]/40 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <FileCode className="w-4 h-4 text-[#8b938d]" />
                    <span className="text-[#e2e3e0]">{file}</span>
                  </div>
                  <Link
                    href="/findings/SEC-402"
                    className="text-[10px] text-[#b5e3cd] hover:underline"
                  >
                    Inspect AST
                  </Link>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-[#293130] flex justify-between items-center text-xs font-mono text-[#8b938d]">
            <span>Verification Coverage: 92%</span>
            <span>Zero Unverified PRs</span>
          </div>
        </div>
      </div>
    </div>
  );
}
