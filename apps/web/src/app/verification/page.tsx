'use client';

import React, { useState } from 'react';
import VerificationTimeline from '../../components/verification/VerificationTimeline';
import { fallbackFindings } from '../../lib/api';
import { ShieldCheck, RefreshCw, Terminal, CheckCircle2 } from 'lucide-react';

export default function VerificationPage() {
  const [isCompleted, setIsCompleted] = useState(false);
  const targetFinding = fallbackFindings[0];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#293130] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-[#8b938d]">Verification Loop</span>
            <span className="text-[#8b938d]">/</span>
            <span className="text-xs font-mono text-[#b5e3cd] font-bold">src/auth/middleware.ts</span>
          </div>
          <h1 className="text-2xl font-bold text-[#e2e3e0] mt-1 tracking-tight">
            Autonomous Verification Engine
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs font-mono px-2.5 py-1 rounded bg-[#171D1D] border border-[#293130] text-[#8b938d]">
            Mode: Isolated Sandbox
          </span>
        </div>
      </div>

      {/* Verification Engine Workspace */}
      <VerificationTimeline
        finding={targetFinding}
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
