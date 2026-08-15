'use client';

import React, { useState, useEffect } from 'react';
import VerificationTimeline from '../../components/verification/VerificationTimeline';
import { fetchRepositories, fetchFindings, fallbackFindings, fallbackRepositories } from '../../lib/api';
import { ShieldCheck, RefreshCw, Terminal, CheckCircle2, FolderGit2, Plus } from 'lucide-react';
import { Repository, Finding } from '../../types';
import AnalyzeRepositoryModal from '../../components/repositories/AnalyzeRepositoryModal';

export default function VerificationPage() {
  const [repos, setRepos] = useState<Repository[]>(fallbackRepositories);
  const [selectedRepoId, setSelectedRepoId] = useState<string>('REPO-AUTH-001');
  const [findings, setFindings] = useState<Finding[]>(fallbackFindings);
  const [selectedFindingId, setSelectedFindingId] = useState<string>('SEC-402');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  const loadData = async () => {
    const [repoList, findingsList] = await Promise.all([
      fetchRepositories(),
      fetchFindings({ repository_id: selectedRepoId })
    ]);
    if (repoList && repoList.length > 0) setRepos(repoList);
    if (findingsList && findingsList.length > 0) {
      setFindings(findingsList);
      if (!findingsList.some(f => f.id === selectedFindingId)) {
        setSelectedFindingId(findingsList[0].id);
      }
    }
  };

  useEffect(() => {
    loadData();
  }, [selectedRepoId]);

  const currentRepo = repos.find(r => r.id === selectedRepoId) || repos[0] || fallbackRepositories[0];
  const currentFinding = findings.find(f => f.id === selectedFindingId) || findings[0] || fallbackFindings[0];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Modal for pasting custom repo URL */}
      <AnalyzeRepositoryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={async (newRepoId) => {
          const repoList = await fetchRepositories();
          setRepos(repoList);
          setSelectedRepoId(newRepoId);
        }}
      />

      {/* Header with Repository Selector & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#293130] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-[#8b938d]">Verification Loop</span>
            <span className="text-[#8b938d]">/</span>
            <span className="text-xs font-mono text-[#b5e3cd] font-bold">
              {currentFinding?.file || 'src/auth/middleware.ts'}
            </span>
          </div>
          <h1 className="text-2xl font-bold text-[#e2e3e0] mt-1 tracking-tight">
            Autonomous Verification Engine
          </h1>
        </div>

        {/* Repository & Finding Selector Controls */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 bg-[#171D1D] border border-[#293130] px-3 py-1.5 rounded">
            <FolderGit2 className="w-3.5 h-3.5 text-[#b5e3cd]" />
            <select
              value={selectedRepoId}
              onChange={e => setSelectedRepoId(e.target.value)}
              className="bg-transparent text-xs font-mono text-[#e2e3e0] outline-none cursor-pointer"
            >
              {repos.map(r => (
                <option key={r.id} value={r.id} className="bg-[#171D1D] text-[#e2e3e0]">
                  {r.name} ({r.language})
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-[#171D1D] hover:bg-[#1e201f] text-[#b5e3cd] border border-[#b5e3cd]/40 hover:border-[#b5e3cd] text-xs font-mono px-3 py-1.5 rounded flex items-center gap-1.5 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Analyze Custom Repo</span>
          </button>
        </div>
      </div>

      {/* Findings Tab Bar for Selected Repository */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs font-mono">
        <span className="text-[#8b938d] text-[11px] uppercase mr-1">Target Finding:</span>
        {findings.map(f => (
          <button
            key={f.id}
            onClick={() => setSelectedFindingId(f.id)}
            className={`px-3 py-1.5 rounded border transition-all flex items-center gap-2 ${
              selectedFindingId === f.id
                ? 'bg-[#171D1D] border-[#b5e3cd] text-[#b5e3cd] font-bold'
                : 'bg-[#121718] border-[#293130] text-[#8b938d] hover:text-[#e2e3e0]'
            }`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${f.severity === 'CRITICAL' ? 'bg-[#ffb4ab]' : 'bg-[#fdb786]'}`} />
            <span>{f.id}: {f.title.slice(0, 24)}...</span>
          </button>
        ))}
      </div>

      {/* Verification Engine Workspace */}
      <VerificationTimeline
        key={`${selectedRepoId}-${selectedFindingId}`}
        finding={currentFinding}
        onVerified={() => setIsCompleted(true)}
      />

      {/* Verification Rules Reference */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
        <div className="bg-[#121718] border border-[#293130] rounded p-4 font-mono text-xs">
          <div className="text-[#b5e3cd] font-bold mb-1">1. Zero Hallucination Guarantee</div>
          <p className="text-[11px] text-[#8b938d]">
            Every fix must be accompanied by an executable test case that fails before the patch and passes after.
          </p>
        </div>

        <div className="bg-[#121718] border border-[#293130] rounded p-4 font-mono text-xs">
          <div className="text-[#b5e3cd] font-bold mb-1">2. Sandboxed Isolation</div>
          <p className="text-[11px] text-[#8b938d]">
            Code execution is restricted to isolated runner containers with CPU, memory, and filesystem quotas.
          </p>
        </div>

        <div className="bg-[#121718] border border-[#293130] rounded p-4 font-mono text-xs">
          <div className="text-[#b5e3cd] font-bold mb-1">3. Verifiable Evidence Chain</div>
          <p className="text-[11px] text-[#8b938d]">
            Cryptographic SHA-256 hashes record test execution traces, assertion counts, and zero regression proofs.
          </p>
        </div>
      </div>
    </div>
  );
}
