'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  SearchCheck,
  RefreshCw,
  FolderGit2,
  AlertTriangle,
  ArrowUpRight,
  TrendingUp,
  Activity,
  Play
} from 'lucide-react';
import { fetchOverview, fetchFindings } from '../../lib/api';
import { SystemOverview, Finding } from '../../types';

export default function DashboardPage() {
  const [overview, setOverview] = useState<SystemOverview | null>(null);
  const [findings, setFindings] = useState<Finding[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const [ov, fnd] = await Promise.all([fetchOverview(), fetchFindings()]);
      setOverview(ov);
      setFindings(fnd);
      setLoading(false);
    }
    load();
  }, []);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#293130] pb-4">
        <div>
          <h1 className="text-2xl font-bold text-[#e2e3e0] tracking-tight">System Overview</h1>
          <p className="text-xs text-[#8b938d] mt-1">
            Application-wide verification loop health, quality metrics, and cryptographic audit proofs.
          </p>
        </div>
        <div className="flex items-center gap-4 text-xs font-mono text-[#8b938d]">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#b5e3cd] animate-pulse" />
            <span>ENV: PRODUCTION</span>
          </span>
          <span>LAST SYNC: {overview?.last_sync_utc || '14:02:44 UTC'}</span>
        </div>
      </div>

      {/* Top Metric Cards: Overall Quality Score & 30D Trends */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Quality Score Card */}
        <div className="lg:col-span-4 bg-[#171D1D] border border-[#293130] rounded-lg p-5 flex flex-col justify-between min-h-[220px]">
          <div>
            <div className="text-[11px] font-mono uppercase text-[#8b938d] mb-1">Overall Quality Score</div>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-bold font-mono text-[#b5e3cd]">
                {overview?.overall_quality_score || 91}
              </span>
              <span className="text-sm font-mono text-[#8b938d]">/100</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#293130]">
            <div>
              <div className="text-[10px] font-mono text-[#8b938d]">SECURITY</div>
              <div className="text-base font-mono font-bold text-[#b5e3cd]">
                {overview?.security_score || 94}
              </div>
            </div>
            <div>
              <div className="text-[10px] font-mono text-[#8b938d]">TESTING</div>
              <div className="text-base font-mono font-bold text-[#fdb786]">
                {overview?.testing_score || 87}
              </div>
            </div>
            <div>
              <div className="text-[10px] font-mono text-[#8b938d]">CODE QUALITY</div>
              <div className="text-base font-mono font-bold text-[#b5e3cd]">
                {overview?.code_quality_score || 91}
              </div>
            </div>
            <div>
              <div className="text-[10px] font-mono text-[#8b938d]">RELIABILITY</div>
              <div className="text-base font-mono font-bold text-[#b5e3cd]">
                {overview?.reliability_score || 95}
              </div>
            </div>
          </div>
        </div>

        {/* 30-Day Trend Sparkline Card */}
        <div className="lg:col-span-8 bg-[#171D1D] border border-[#293130] rounded-lg p-5 flex flex-col justify-between min-h-[220px] relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[11px] font-mono uppercase text-[#8b938d]">Quality & Verification Trends (30D)</div>
              <div className="text-xs text-[#e2e3e0] mt-0.5">Continuous verification loop regression rate</div>
            </div>
            <div className="flex items-center gap-1 text-xs font-mono text-[#b5e3cd] bg-[#093729]/30 border border-[#b5e3cd]/30 px-2 py-0.5 rounded">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>+2.4% Δ</span>
            </div>
          </div>

          {/* SVG Sparkline */}
          <div className="h-28 w-full mt-4 relative">
            <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
              <line x1="0" y1="25" x2="100" y2="25" stroke="#293130" strokeDasharray="2 2" strokeWidth="0.5" />
              <line x1="0" y1="50" x2="100" y2="50" stroke="#293130" strokeDasharray="2 2" strokeWidth="0.5" />
              <line x1="0" y1="75" x2="100" y2="75" stroke="#293130" strokeDasharray="2 2" strokeWidth="0.5" />
              <path
                d="M 0,80 L 10,75 L 20,78 L 30,60 L 40,65 L 50,40 L 60,45 L 70,30 L 80,20 L 90,25 L 100,10"
                fill="none"
                stroke="#b5e3cd"
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>

          <div className="flex justify-between text-[10px] font-mono text-[#8b938d] pt-2 border-t border-[#293130]">
            <span>30 DAYS AGO</span>
            <span>15 DAYS AGO</span>
            <span>TODAY (CURRENT BUILD)</span>
          </div>
        </div>
      </div>

      {/* Verification Matrix & Quick Finding Action */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Active Findings Highlight Table */}
        <div className="lg:col-span-8 bg-[#171D1D] border border-[#293130] rounded-lg p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-[#293130] pb-3 mb-4">
              <div className="flex items-center gap-2">
                <SearchCheck className="w-4 h-4 text-[#b5e3cd]" />
                <span className="text-xs font-mono font-bold text-[#e2e3e0] uppercase">
                  Identified Vectors & Verification Status
                </span>
              </div>
              <Link href="/findings" className="text-xs font-mono text-[#b5e3cd] hover:underline flex items-center gap-1">
                <span>View All Findings ({findings.length})</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="space-y-2">
              {findings.slice(0, 4).map(f => (
                <Link
                  key={f.id}
                  href={`/findings/${f.id}`}
                  className="p-3 bg-[#121718] hover:bg-[#1e201f] border border-[#293130] hover:border-[#b5e3cd]/50 rounded flex items-center justify-between transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                        f.severity === 'CRITICAL'
                          ? 'bg-[#93000a] text-[#ffdad6]'
                          : f.severity === 'HIGH'
                          ? 'bg-[#4d2523] text-[#ffcdca]'
                          : 'bg-[#6d3d16] text-[#fdb786]'
                      }`}
                    >
                      {f.severity}
                    </span>
                    <div>
                      <div className="text-xs font-medium text-[#e2e3e0] group-hover:text-[#b5e3cd] transition-colors">
                        {f.title}
                      </div>
                      <div className="text-[11px] font-mono text-[#8b938d]">
                        {f.file}:{f.line_start}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-[11px] font-mono text-[#8b938d] bg-[#171D1D] px-2 py-0.5 rounded border border-[#293130]">
                      {f.verification_status}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#8b938d] group-hover:text-[#b5e3cd] transition-colors" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Launch Verification Action Card */}
        <div className="lg:col-span-4 bg-[#121718] border border-[#293130] rounded-lg p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <RefreshCw className="w-4 h-4 text-[#b5e3cd]" />
              <span className="text-xs font-mono font-bold text-[#e2e3e0] uppercase">
                Active Verification Loop
              </span>
            </div>
            <p className="text-xs text-[#8b938d] leading-relaxed">
              Target repository <code>forge-engine/core-auth-service</code> has 1 critical vector pending verification certificate generation.
            </p>
          </div>

          <div className="mt-6 p-3 bg-[#171D1D] border border-[#ffb4ab]/30 rounded space-y-2 font-mono text-xs">
            <div className="text-[11px] text-[#ffb4ab] font-bold">#402: Authentication Bypass</div>
            <div className="text-[10px] text-[#8b938d]">Reproduction test ready. Unified diff patch synthesized.</div>
            <Link
              href="/verification"
              className="mt-3 w-full bg-[#b5e3cd] text-[#002116] hover:bg-[#bfedd7] text-xs font-bold py-2 rounded flex items-center justify-center gap-1.5 transition-all shadow-[0_2px_0_#244e3e]"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Verify Finding #402</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
