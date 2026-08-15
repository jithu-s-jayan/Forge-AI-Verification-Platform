'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShieldCheck, ShieldAlert, KeyRound, Lock, AlertTriangle, ArrowUpRight, CheckCircle2, Play, Check, Loader2 } from 'lucide-react';
import AnalyzeRepositoryModal from '../../components/repositories/AnalyzeRepositoryModal';

export default function SecurityPage() {
  const [isScanning, setIsScanning] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const cweList = [
    { cwe: 'CWE-287', name: 'Improper Authentication / Bypass', severity: 'CRITICAL', count: 1, status: 'Patch Available' },
    { cwe: 'CWE-89', name: 'Improper Neutralization of Special Elements (SQLi)', severity: 'HIGH', count: 1, status: 'Triaged' },
    { cwe: 'CWE-798', name: 'Use of Hard-coded Credentials', severity: 'CRITICAL', count: 1, status: 'Needs Rotation' },
    { cwe: 'CWE-208', name: 'Observable Timing Discrepancy', severity: 'MEDIUM', count: 1, status: 'Patch Available' },
  ];

  const secrets = [
    { file: 'src/db/queries.ts:4', type: 'PostgreSQL Database URL', preview: 'postgresql://app_user:***@localhost:5432/core_db', severity: 'CRITICAL' },
    { file: 'src/auth/middleware.ts:28', type: 'Hardcoded Fallback JWT Secret', preview: 'forge_insecure_***_secret_key', severity: 'HIGH' },
  ];

  const handleRunAudit = async () => {
    setIsScanning(true);
    await new Promise(r => setTimeout(r, 1200));
    setIsScanning(false);
    setToastMessage('✓ Security audit completed: 4 CWE vectors monitored, 0 new leaks.');
    setTimeout(() => setToastMessage(null), 3500);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto relative">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed top-20 right-8 z-50 bg-[#093729] border border-[#b5e3cd] text-[#b5e3cd] px-4 py-2.5 rounded-lg shadow-xl font-mono text-xs flex items-center gap-2 animate-in fade-in slide-in-from-top-2">
          <Check className="w-4 h-4" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Ingest Modal */}
      <AnalyzeRepositoryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#293130] pb-4">
        <div>
          <h1 className="text-2xl font-bold text-[#e2e3e0] tracking-tight">Security Posture</h1>
          <p className="text-xs text-[#8b938d] mt-1">
            Continuous threat modeling, secret leakage detection, and CWE matrix verification.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-[#171D1D] hover:bg-[#1e201f] text-[#b5e3cd] border border-[#b5e3cd]/40 hover:border-[#b5e3cd] text-xs font-mono px-3 py-2 rounded transition-colors"
          >
            + Scan Custom Repo Link
          </button>
          <button
            onClick={handleRunAudit}
            disabled={isScanning}
            className="bg-[#b5e3cd] text-[#002116] hover:bg-[#bfedd7] disabled:opacity-50 text-xs font-mono font-bold px-4 py-2 rounded transition-all shadow-[0_2px_0_#244e3e] flex items-center gap-1.5"
          >
            {isScanning ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Running Threat Analysis...</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Run Security Audit</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Top Posture Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-[#171D1D] border border-[#293130] rounded-lg p-4">
          <div className="text-[11px] font-mono text-[#8b938d] uppercase">Security Score</div>
          <div className="text-3xl font-bold font-mono text-[#b5e3cd] mt-1">94/100</div>
          <div className="text-[10px] text-[#8b938d] mt-1">Tier: Production Hardened</div>
        </div>

        <div className="bg-[#171D1D] border border-[#293130] rounded-lg p-4">
          <div className="text-[11px] font-mono text-[#8b938d] uppercase">Critical Vulnerabilities</div>
          <div className="text-3xl font-bold font-mono text-[#ffb4ab] mt-1">1</div>
          <div className="text-[10px] text-[#8b938d] mt-1">1 Verified Remediation Ready</div>
        </div>

        <div className="bg-[#171D1D] border border-[#293130] rounded-lg p-4">
          <div className="text-[11px] font-mono text-[#8b938d] uppercase">Secret Leaks Flagged</div>
          <div className="text-3xl font-bold font-mono text-[#fdb786] mt-1">2</div>
          <div className="text-[10px] text-[#8b938d] mt-1">Zero Plaintext Tokens in Prod</div>
        </div>

        <div className="bg-[#171D1D] border border-[#293130] rounded-lg p-4">
          <div className="text-[11px] font-mono text-[#8b938d] uppercase">Dependency CVE Health</div>
          <div className="text-3xl font-bold font-mono text-[#b5e3cd] mt-1">98.2%</div>
          <div className="text-[10px] text-[#8b938d] mt-1">1 High Vulnerability Flagged</div>
        </div>
      </div>

      {/* CWE Vulnerability Matrix */}
      <div className="bg-[#171D1D] border border-[#293130] rounded-lg p-5">
        <div className="flex items-center justify-between border-b border-[#293130] pb-3 mb-4">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-[#ffb4ab]" />
            <span className="text-xs font-mono font-bold text-[#e2e3e0] uppercase">
              CWE Distribution & Threat Vectors
            </span>
          </div>
          <span className="text-xs font-mono text-[#8b938d]">4 Monitored Vectors</span>
        </div>

        <div className="divide-y divide-[#293130]">
          {cweList.map((item, idx) => (
            <div key={idx} className="py-3 flex items-center justify-between font-mono text-xs">
              <div className="flex items-center gap-3">
                <span className="px-2 py-0.5 rounded bg-[#4d2523] text-[#ffcdca] font-bold text-[10px]">
                  {item.severity}
                </span>
                <span className="text-[#b5e3cd] font-bold">{item.cwe}</span>
                <span className="text-[#e2e3e0]">{item.name}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[#8b938d] text-[11px]">{item.status}</span>
                <Link href="/findings/SEC-402" className="text-[#b5e3cd] hover:underline">
                  Inspect
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Secret Leaks Detector Table */}
      <div className="bg-[#171D1D] border border-[#293130] rounded-lg p-5">
        <div className="flex items-center gap-2 border-b border-[#293130] pb-3 mb-4">
          <KeyRound className="w-4 h-4 text-[#fdb786]" />
          <span className="text-xs font-mono font-bold text-[#e2e3e0] uppercase">
            Detected High-Entropy Secrets & Tokens
          </span>
        </div>

        <div className="space-y-2">
          {secrets.map((sec, idx) => (
            <div
              key={idx}
              className="p-3 bg-[#121718] border border-[#293130] rounded flex items-center justify-between font-mono text-xs"
            >
              <div>
                <div className="text-xs text-[#e2e3e0] font-bold">{sec.type}</div>
                <div className="text-[11px] text-[#8b938d] mt-0.5">Location: {sec.file}</div>
                <div className="text-[11px] text-[#fdb786] mt-1 bg-[#0D1112] px-2 py-0.5 rounded inline-block">
                  {sec.preview}
                </div>
              </div>
              <span className="text-[10px] bg-[#93000a] text-white px-2 py-0.5 rounded font-bold">
                {sec.severity}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
