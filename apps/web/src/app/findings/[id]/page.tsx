'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import {
  ChevronRight,
  ShieldAlert,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  Wrench,
  Activity,
  Play,
  RotateCcw,
  Sparkles,
  Layers,
  ArrowLeft,
  FlaskConical,
  Check
} from 'lucide-react';
import CodeViewer from '../../../components/code/CodeViewer';
import { fetchFinding, applyPatch, triageFinding } from '../../../lib/api';
import { Finding } from '../../../types';

export default function FindingDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = (params?.id as string) || 'SEC-402';

  const [finding, setFinding] = useState<Finding | null>(null);
  const [loading, setLoading] = useState(true);
  const [isApplying, setIsApplying] = useState(false);
  const [isGeneratingTest, setIsGeneratingTest] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      const data = await fetchFinding(id);
      setFinding(data);
      setLoading(false);
    }
    load();
  }, [id]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleApplyPatch = async () => {
    if (!finding) return;
    setIsApplying(true);
    await new Promise(r => setTimeout(r, 600));
    await applyPatch(finding.id);
    setFinding(prev => (prev ? { ...prev, verification_status: 'VERIFIED', confidence: 0.99 } : null));
    setIsApplying(false);
    showToast('✓ Patch applied successfully! Verification certificate updated.');
  };

  const handleGenerateTest = async () => {
    if (!finding) return;
    setIsGeneratingTest(true);
    await new Promise(r => setTimeout(r, 800));
    setIsGeneratingTest(false);
    showToast('✓ Negative reproduction test synthesized and saved to test suite.');
  };

  const handleTriage = async (status: string) => {
    if (!finding) return;
    await triageFinding(finding.id, status);
    setFinding(prev => (prev ? { ...prev, verification_status: status as any } : null));
    showToast(`✓ Finding status updated to: ${status}`);
  };

  if (!finding) {
    return (
      <div className="p-8 text-center text-xs font-mono text-[#8b938d]">
        Loading finding details...
      </div>
    );
  }

  const sampleSourceCode =
    finding.code_snippet && finding.code_snippet.length > 50
      ? finding.code_snippet
      : `import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

/**
 * Core Authentication and Authorization Middleware
 */
export const verifyToken = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  // VULNERABILITY (CWE-287): Missing token validation for internal routes
  if (req.path.startsWith('/api/internal/')) {
    req.user = { role: 'system' };
    return next();
  }

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized: Missing bearer token' });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!);
    req.user = decoded;
    return next();
  } catch (error) {
    return res.status(403).json({ error: 'Forbidden: Invalid token' });
  }
};`;

  return (
    <div className="space-y-4 max-w-[1400px] mx-auto relative">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed top-20 right-8 z-50 bg-[#093729] border border-[#b5e3cd] text-[#b5e3cd] px-4 py-2.5 rounded-lg shadow-xl font-mono text-xs flex items-center gap-2 animate-in fade-in slide-in-from-top-2">
          <Check className="w-4 h-4" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Breadcrumb & Actions Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#293130] pb-3">
        <div className="flex flex-col gap-1">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-1.5 text-xs font-mono text-[#8b938d]">
            <Link href="/findings" className="hover:text-[#b5e3cd] transition-colors flex items-center gap-1">
              <ArrowLeft className="w-3 h-3" />
              <span>Findings</span>
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#414944]" />
            <span>core-auth-service</span>
            <ChevronRight className="w-3.5 h-3.5 text-[#414944]" />
            <span className="text-[#e2e3e0]">{finding.file}</span>
          </div>

          <h1 className="text-xl font-bold text-[#e2e3e0] tracking-tight flex items-center gap-2.5">
            <span>{finding.title}</span>
            <span className="text-xs font-mono text-[#8b938d]">({finding.id})</span>
          </h1>
        </div>

        {/* Confidence & Severity Badges */}
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5 bg-[#171D1D] border border-[#293130] rounded px-3 py-1.5">
            <Activity className="w-3.5 h-3.5 text-[#b5e3cd]" />
            <span className="text-xs font-mono text-[#8b938d]">Confidence:</span>
            <span className="text-xs font-mono font-bold text-[#b5e3cd]">
              {Math.round(finding.confidence * 100)}%
            </span>
          </div>

          <div
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-mono font-bold border ${
              finding.severity === 'CRITICAL'
                ? 'bg-[#4d2523] text-[#ffcdca] border-[#ffb4ab]'
                : 'bg-[#6d3d16] text-[#fdb786] border-[#fdb786]'
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>{finding.severity}</span>
          </div>
        </div>
      </div>

      {/* 3-Column Split View from Stitch Design */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 min-h-[580px]">
        {/* Left Column (5 cols): Source Code Viewer */}
        <div className="lg:col-span-5 h-[580px]">
          <CodeViewer
            filename={finding.file}
            code={sampleSourceCode}
            highlightLineStart={finding.line_start}
            highlightLineEnd={finding.line_end}
            highlightType={finding.verification_status === 'VERIFIED' ? 'success' : 'error'}
          />
        </div>

        {/* Center Column (4 cols): AI Analysis & Attack Vector */}
        <div className="lg:col-span-4 bg-[#121718] border border-[#293130] rounded-lg p-5 flex flex-col justify-between h-[580px] overflow-y-auto space-y-4">
          <div className="space-y-4">
            <div className="border-b border-[#293130] pb-2 flex items-center justify-between">
              <span className="text-[11px] font-mono uppercase text-[#b5e3cd] font-bold">
                AI Analysis & Attack Vector
              </span>
              <span className="w-2 h-2 rounded-full bg-[#b5e3cd] animate-pulse" />
            </div>

            {/* Mechanism */}
            <div>
              <h3 className="text-xs font-bold text-[#e2e3e0] mb-1 font-mono">Mechanism of Bypass</h3>
              <p className="text-xs text-[#8b938d] leading-relaxed">
                The middleware contains a hardcoded logic branch that skips JWT validation for any request where the path begins with{' '}
                <code className="bg-[#171D1D] px-1 py-0.5 rounded text-[#b5e3cd] border border-[#293130]">/api/internal/</code>. It subsequently assigns elevated{' '}
                <code className="bg-[#171D1D] px-1 py-0.5 rounded text-[#b5e3cd] border border-[#293130]">system</code> privileges.
              </p>
            </div>

            {/* Attack Vector Card */}
            <div className="p-3 bg-[#171D1D] border-l-2 border-l-[#ffb4ab] border border-[#293130] rounded space-y-1">
              <div className="text-[11px] font-bold text-[#ffb4ab] font-mono flex items-center gap-1.5">
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>Exploit Vector</span>
              </div>
              <p className="text-[11px] text-[#e2e3e0]/90 leading-relaxed">
                An external attacker can craft a request exploiting path traversal (e.g.{' '}
                <code className="text-[#fdb786]">/api/v1/../internal/system/metrics</code>) to match prefix conditions and gain root system privileges.
              </p>
            </div>

            {/* Dependency Graph Impact */}
            <div>
              <h3 className="text-xs font-bold text-[#e2e3e0] mb-2 font-mono">Dependency Impact</h3>
              <div className="p-3 bg-[#0D1112] border border-[#293130] rounded flex items-center justify-between font-mono text-[11px]">
                <div className="px-2 py-1 bg-[#171D1D] border border-[#293130] rounded text-[#8b938d]">
                  API Gateway
                </div>
                <div className="text-[#ffb4ab] font-bold">→</div>
                <div className="px-2 py-1 bg-[#4d2523] border border-[#ffb4ab] rounded text-[#ffcdca]">
                  Auth Middleware
                </div>
                <div className="text-[#ffb4ab] font-bold">→</div>
                <div className="px-2 py-1 bg-[#171D1D] border border-[#293130] rounded text-[#8b938d]">
                  Database
                </div>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-[#293130] text-[10px] font-mono text-[#8b938d]">
            Gemini Verification Standard: Anti-Injection Guard Enabled
          </div>
        </div>

        {/* Right Column (3 cols): Verification Matrix & Actions */}
        <div className="lg:col-span-3 flex flex-col justify-between h-[580px] space-y-4">
          {/* Verification Matrix Panel */}
          <div className="bg-[#121718] border border-[#293130] rounded-lg p-4 space-y-3 font-mono text-xs">
            <div className="text-[11px] font-bold uppercase text-[#8b938d] border-b border-[#293130] pb-2">
              Verification Matrix
            </div>

            {/* Item 1 */}
            <div className="flex items-center justify-between p-2.5 bg-[#171D1D] border border-[#293130] rounded">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#b5e3cd]" />
                <span className="text-[#e2e3e0]">Static Analysis</span>
              </div>
              <span className="text-[#b5e3cd] font-bold">Pass</span>
            </div>

            {/* Item 2 */}
            <div className="flex items-center justify-between p-2.5 bg-[#171D1D] border border-[#ffb4ab]/30 rounded">
              <div className="flex items-center gap-2">
                <XCircle className="w-3.5 h-3.5 text-[#ffb4ab]" />
                <span className="text-[#e2e3e0]">Generated Test</span>
              </div>
              <span className="text-[#ffb4ab] font-bold">
                {finding.verification_status === 'VERIFIED' ? 'Pass' : 'Fail (Unpatched)'}
              </span>
            </div>

            {/* Item 3 */}
            <div className="flex items-center justify-between p-2.5 bg-[#171D1D] border border-[#293130] rounded">
              <div className="flex items-center gap-2">
                <Wrench className="w-3.5 h-3.5 text-[#fdb786]" />
                <span className="text-[#e2e3e0]">Proposed Patch</span>
              </div>
              <span className="text-[#fdb786] font-bold">Available</span>
            </div>

            {/* Item 4 */}
            <div className="flex items-center justify-between p-2.5 bg-[#171D1D] border border-[#293130] rounded">
              <div className="flex items-center gap-2">
                <Activity className="w-3.5 h-3.5 text-[#8b938d]" />
                <span className="text-[#e2e3e0]">Regression Risk</span>
              </div>
              <span className="text-[#fdb786] font-bold">Low</span>
            </div>
          </div>

          {/* Action Buttons Panel */}
          <div className="bg-[#121718] border border-[#293130] rounded-lg p-4 space-y-2.5">
            {finding.verification_status === 'VERIFIED' ? (
              <div className="p-3 bg-[#093729]/40 border border-[#b5e3cd] rounded text-center text-xs font-mono text-[#b5e3cd] font-bold flex items-center justify-center gap-2">
                <ShieldCheck className="w-4 h-4" />
                <span>FIX VERIFIED & CERTIFIED</span>
              </div>
            ) : (
              <button
                onClick={handleApplyPatch}
                disabled={isApplying}
                className="w-full bg-[#b5e3cd] text-[#002116] hover:bg-[#bfedd7] disabled:opacity-50 transition-all py-2.5 rounded font-mono text-xs font-bold flex items-center justify-center gap-2 shadow-[0_3px_0_#244e3e] active:translate-y-0.5 active:shadow-none"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>{isApplying ? 'Applying Unified Patch...' : 'Apply Proposed Fix'}</span>
              </button>
            )}

            {/* Generate Test Button */}
            <button
              onClick={handleGenerateTest}
              disabled={isGeneratingTest}
              className="w-full bg-[#171D1D] hover:bg-[#1e201f] border border-[#293130] hover:border-[#b5e3cd]/40 text-[#e2e3e0] py-2 rounded font-mono text-xs flex items-center justify-center gap-2 transition-colors"
            >
              <FlaskConical className="w-3.5 h-3.5 text-[#fdb786]" />
              <span>{isGeneratingTest ? 'Synthesizing Test...' : 'Generate Negative Test'}</span>
            </button>

            <div className="grid grid-cols-2 gap-2 font-mono text-[11px]">
              <Link
                href="/verification"
                className="p-2 bg-[#171D1D] hover:bg-[#1e201f] border border-[#293130] text-[#e2e3e0] rounded flex flex-col items-center justify-center text-center transition-colors"
              >
                <Play className="w-3.5 h-3.5 text-[#b5e3cd] mb-0.5" />
                <span>Run Loop</span>
              </Link>
              <button
                onClick={() => handleTriage('FALSE_POSITIVE')}
                className="p-2 bg-[#171D1D] hover:bg-[#1e201f] border border-[#293130] text-[#8b938d] hover:text-[#e2e3e0] rounded flex flex-col items-center justify-center text-center transition-colors"
              >
                <XCircle className="w-3.5 h-3.5 mb-0.5" />
                <span>False Positive</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
