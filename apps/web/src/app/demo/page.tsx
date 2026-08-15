'use client';

import React from 'react';
import Link from 'next/link';
import { Sparkles, ArrowRight, Play, CheckCircle2, ShieldAlert, Layers, RefreshCw } from 'lucide-react';
import VerificationTimeline from '../../components/verification/VerificationTimeline';
import { fallbackFindings } from '../../lib/api';

export default function DemoPage() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Demo Banner */}
      <div className="p-4 bg-[#171D1D] border border-[#b5e3cd]/40 rounded-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded bg-[#b5e3cd]/20 border border-[#b5e3cd]/40 text-[#b5e3cd] flex items-center justify-center font-bold">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="text-sm font-bold text-[#e2e3e0] flex items-center gap-2">
              <span>DEMO MODE ACTIVE</span>
              <span className="text-[10px] font-mono bg-[#093729] text-[#b5e3cd] px-2 py-0.5 rounded">
                DETERMINISTIC SIMULATION
              </span>
            </div>
            <div className="text-xs text-[#8b938d] mt-0.5">
              Bundled with realistic demo repository <code>core-auth-service</code> containing intentional verification vectors.
            </div>
          </div>
        </div>

        <Link
          href="/dashboard"
          className="bg-[#b5e3cd] text-[#002116] hover:bg-[#bfedd7] text-xs font-mono font-bold px-4 py-2 rounded transition-all shadow-[0_2px_0_#244e3e]"
        >
          Explore All Views
        </Link>
      </div>

      {/* Guided Walkthrough Steps */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Link
          href="/findings/SEC-402"
          className="p-4 bg-[#121718] hover:bg-[#171D1D] border border-[#293130] hover:border-[#b5e3cd]/50 rounded-lg transition-all group"
        >
          <div className="text-[10px] font-mono text-[#b5e3cd] mb-1">STEP 1</div>
          <div className="text-xs font-bold text-[#e2e3e0] group-hover:text-[#b5e3cd]">
            Inspect Finding #402
          </div>
          <p className="text-[11px] text-[#8b938d] mt-1">
            View 3-column split view with AST source code and AI explanation.
          </p>
        </Link>

        <Link
          href="/verification"
          className="p-4 bg-[#121718] hover:bg-[#171D1D] border border-[#293130] hover:border-[#b5e3cd]/50 rounded-lg transition-all group"
        >
          <div className="text-[10px] font-mono text-[#fdb786] mb-1">STEP 2</div>
          <div className="text-xs font-bold text-[#e2e3e0] group-hover:text-[#b5e3cd]">
            Run Verification Loop
          </div>
          <p className="text-[11px] text-[#8b938d] mt-1">
            Execute 5-stage verification with deterministic reproduction.
          </p>
        </Link>

        <Link
          href="/dependencies"
          className="p-4 bg-[#121718] hover:bg-[#171D1D] border border-[#293130] hover:border-[#b5e3cd]/50 rounded-lg transition-all group"
        >
          <div className="text-[10px] font-mono text-[#b5e3cd] mb-1">STEP 3</div>
          <div className="text-xs font-bold text-[#e2e3e0] group-hover:text-[#b5e3cd]">
            Trace Blast Radius
          </div>
          <p className="text-[11px] text-[#8b938d] mt-1">
            Inspect interactive React Flow dependency vulnerability impact.
          </p>
        </Link>

        <Link
          href="/reports"
          className="p-4 bg-[#121718] hover:bg-[#171D1D] border border-[#293130] hover:border-[#b5e3cd]/50 rounded-lg transition-all group"
        >
          <div className="text-[10px] font-mono text-[#b5e3cd] mb-1">STEP 4</div>
          <div className="text-xs font-bold text-[#e2e3e0] group-hover:text-[#b5e3cd]">
            Export Formal Report
          </div>
          <p className="text-[11px] text-[#8b938d] mt-1">
            Download cryptographic Markdown/JSON audit certificate.
          </p>
        </Link>
      </div>

      {/* Live Interactive Verification Workspace embedded */}
      <div className="bg-[#171D1D] border border-[#293130] rounded-lg p-6">
        <div className="mb-4">
          <h2 className="text-sm font-bold font-mono text-[#e2e3e0] uppercase">
            Live Interactive Verification Runner
          </h2>
          <p className="text-xs text-[#8b938d]">
            Click "Run Verification Loop" below to simulate the complete verification pipeline in real-time.
          </p>
        </div>

        <VerificationTimeline finding={fallbackFindings[0]} />
      </div>
    </div>
  );
}
