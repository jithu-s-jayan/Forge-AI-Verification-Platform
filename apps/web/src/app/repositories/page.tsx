'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FolderGit2, GitBranch, ShieldCheck, Activity, Search, FileCode, CheckCircle2, Plus, Play } from 'lucide-react';
import { fetchRepositories, fallbackRepositories } from '../../lib/api';
import { Repository } from '../../types';
import AnalyzeRepositoryModal from '../../components/repositories/AnalyzeRepositoryModal';

export default function RepositoriesPage() {
  const router = useRouter();
  const [repos, setRepos] = useState<Repository[]>(fallbackRepositories);
  const [selectedRepoId, setSelectedRepoId] = useState<string>('REPO-AUTH-001');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const loadRepos = async () => {
    const data = await fetchRepositories();
    if (data && data.length > 0) {
      setRepos(data);
      if (!data.some(r => r.id === selectedRepoId)) {
        setSelectedRepoId(data[0].id);
      }
    }
    setLoading(false);
  };

  useEffect(() => {
    loadRepos();
  }, []);

  const currentRepo = repos.find(r => r.id === selectedRepoId) || repos[0] || fallbackRepositories[0];

  const sampleFiles = [
    'src/auth/middleware.ts',
    'src/db/queries.ts',
    'src/api/routes.ts',
    'tests/auth.test.ts',
    'package.json'
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Modal for pasting custom repo URL */}
      <AnalyzeRepositoryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={async (newRepoId) => {
          await loadRepos();
          setSelectedRepoId(newRepoId);
        }}
      />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#293130] pb-4">
        <div>
          <h1 className="text-2xl font-bold text-[#e2e3e0] tracking-tight">Connected Repositories</h1>
          <p className="text-xs text-[#8b938d] mt-1">
            Manage repository snapshots, branch indexing, and automated verification loops.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-[#b5e3cd] text-[#002116] hover:bg-[#bfedd7] text-xs font-mono font-bold px-3.5 py-2 rounded transition-all shadow-[0_2px_0_#244e3e] flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>+ Ingest New Repository</span>
          </button>
        </div>
      </div>

      {/* Repositories Split-View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Repo Cards (Left 5 cols) */}
        <div className="lg:col-span-5 space-y-3">
          {repos.map(r => (
            <div
              key={r.id}
              onClick={() => setSelectedRepoId(r.id)}
              className={`p-4 rounded-lg border cursor-pointer transition-all ${
                selectedRepoId === r.id
                  ? 'bg-[#171D1D] border-[#b5e3cd] shadow-[0_0_12px_rgba(181,227,205,0.08)]'
                  : 'bg-[#121718] border-[#293130] hover:bg-[#171D1D]'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <FolderGit2 className={`w-4 h-4 ${selectedRepoId === r.id ? 'text-[#b5e3cd]' : 'text-[#8b938d]'}`} />
                  <span className="text-xs font-bold text-[#e2e3e0]">{r.name}</span>
                </div>
                <span className="text-[10px] font-mono bg-[#0D1112] border border-[#293130] px-2 py-0.5 rounded text-[#8b938d]">
                  {r.language}
                </span>
              </div>

              <div className="flex items-center justify-between text-xs font-mono text-[#8b938d]">
                <div className="flex items-center gap-1">
                  <GitBranch className="w-3 h-3" />
                  <span>{r.default_branch || 'main'}</span>
                </div>
                <div>
                  Score: <span className="text-[#b5e3cd] font-bold">{r.health_score || 91}/100</span>
                </div>
              </div>
            </div>
          ))}

          <button
            onClick={() => setIsModalOpen(true)}
            className="w-full p-3.5 bg-[#121718] hover:bg-[#171D1D] border border-dashed border-[#293130] hover:border-[#b5e3cd]/60 rounded-lg text-xs font-mono text-[#8b938d] hover:text-[#b5e3cd] flex items-center justify-center gap-2 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Upload or Ingest Another Repository Link</span>
          </button>
        </div>

        {/* Repository File Tree & Inspector (Right 7 cols) */}
        <div className="lg:col-span-7 bg-[#171D1D] border border-[#293130] rounded-lg p-5 flex flex-col justify-between min-h-[440px]">
          <div>
            <div className="flex items-center justify-between border-b border-[#293130] pb-3 mb-4">
              <div>
                <h2 className="text-sm font-bold text-[#e2e3e0]">{currentRepo.full_name || currentRepo.name}</h2>
                <div className="text-xs font-mono text-[#8b938d] mt-0.5">Framework: {currentRepo.framework || 'Node.js'}</div>
              </div>
              <button
                onClick={() => router.push('/verification')}
                className="text-xs font-mono bg-[#b5e3cd] text-[#002116] hover:bg-[#bfedd7] px-3.5 py-1.5 rounded font-bold transition-all shadow-[0_2px_0_#244e3e] flex items-center gap-1.5"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Start Verification Run</span>
              </button>
            </div>

            {/* Score Breakdown Row */}
            <div className="grid grid-cols-3 gap-3 mb-4">
              <div className="p-2.5 bg-[#121718] border border-[#293130] rounded font-mono text-xs">
                <div className="text-[10px] text-[#8b938d]">SECURITY</div>
                <div className="text-sm font-bold text-[#b5e3cd]">{currentRepo.security_score || 94}/100</div>
              </div>
              <div className="p-2.5 bg-[#121718] border border-[#293130] rounded font-mono text-xs">
                <div className="text-[10px] text-[#8b938d]">TESTING</div>
                <div className="text-sm font-bold text-[#fdb786]">{currentRepo.testing_score || 87}/100</div>
              </div>
              <div className="p-2.5 bg-[#121718] border border-[#293130] rounded font-mono text-xs">
                <div className="text-[10px] text-[#8b938d]">RELIABILITY</div>
                <div className="text-sm font-bold text-[#b5e3cd]">{currentRepo.reliability_score || 95}/100</div>
              </div>
            </div>

            <div className="space-y-2 font-mono text-xs">
              <div className="text-[#8b938d] text-[11px] mb-2 uppercase">Indexed Source Manifest:</div>
              {sampleFiles.map((file, idx) => (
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
            <span>Verification Coverage: 94%</span>
            <span className="text-[#b5e3cd]">Verification Matrix Active</span>
          </div>
        </div>
      </div>
    </div>
  );
}
