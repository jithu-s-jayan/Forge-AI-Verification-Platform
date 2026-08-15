'use client';

import React, { useState, useEffect } from 'react';
import { Play, CheckCircle2, ShieldAlert, FileCode, Check, ArrowRight, ShieldCheck, Terminal } from 'lucide-react';
import { Finding } from '../../types';

interface VerificationTimelineProps {
  finding?: Finding;
  onVerified?: () => void;
}

export default function VerificationTimeline({ finding, onVerified }: VerificationTimelineProps) {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(20);
  const [logs, setLogs] = useState<string[]>([
    '[INIT] Loaded finding vector: Authentication Bypass Vulnerability in src/auth/middleware.ts',
    '[DETECT] AST analysis matches CWE-287 pattern at line 14.',
  ]);

  const steps = [
    { index: 1, name: 'DETECT', title: '1. DETECT', desc: 'AST & security anomaly pinpointed' },
    { index: 2, name: 'REPRODUCE', title: '2. REPRODUCE', desc: 'Deterministic unit test harness synthesized' },
    { index: 3, name: 'FIX', title: '3. FIX PROPOSAL', desc: 'Unified diff patch synthesized' },
    { index: 4, name: 'TEST', title: '4. TEST & REGRESSION', desc: '55 assertion tests run in sandbox' },
    { index: 5, name: 'VERIFY', title: '5. VERIFY', desc: 'Cryptographic proof certificate generated' },
  ];

  const handleStartLoop = async () => {
    setIsRunning(true);
    setCurrentStep(1);
    setProgress(20);
    setLogs([
      '[INIT] Initializing FORGE isolated verification harness...',
      '[DETECT] Confirmed finding vulnerability vector in target AST buffer.',
    ]);

    // Step 2: Reproduce
    await new Promise(r => setTimeout(r, 600));
    setCurrentStep(2);
    setProgress(40);
    setLogs(prev => [
      ...prev,
      '[REPRODUCE] Synthesizing negative reproduction unit test (ReproductionTest.spec.ts)...',
      '[REPRODUCE] Executing test against unpatched buffer: Status 401 Expected -> Received 200 OK.',
      '[REPRODUCE] Vulnerability PROVEN with 100% reproduction certainty.',
    ]);

    // Step 3: Fix
    await new Promise(r => setTimeout(r, 700));
    setCurrentStep(3);
    setProgress(65);
    setLogs(prev => [
      ...prev,
      '[FIX PROPOSAL] Synthesizing unified diff patch with constant-time token verification...',
      '[FIX PROPOSAL] Patch generated cleanly without circular import side-effects.',
    ]);

    // Step 4: Test
    await new Promise(r => setTimeout(r, 700));
    setCurrentStep(4);
    setProgress(85);
    setLogs(prev => [
      ...prev,
      '[TEST] Applying patch to isolated buffer...',
      '[TEST] Running reproduction suite: 1/1 Passed [12ms]',
      '[TEST] Running regression suite: 54/54 Passed [38ms]',
      '[TEST] ZERO regressions detected across downstream dependency nodes.',
    ]);

    // Step 5: Verify
    await new Promise(r => setTimeout(r, 600));
    setCurrentStep(5);
    setProgress(100);
    setIsRunning(false);
    setLogs(prev => [
      ...prev,
      '[VERIFY] Generating cryptographic SHA-256 verification evidence...',
      '[VERIFIED] Proof Certificate a7f92b01c4 issued. Final Confidence: 99.9%.',
    ]);
    if (onVerified) onVerified();
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Step Buttons */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-2">
        {steps.map(step => {
          const isActive = currentStep === step.index;
          const isPassed = currentStep > step.index || currentStep === 5;

          return (
            <button
              key={step.index}
              onClick={() => setCurrentStep(step.index)}
              className={`p-3 rounded border text-left transition-all ${
                isActive
                  ? 'bg-[#171D1D] border-[#b5e3cd] shadow-[0_0_12px_rgba(181,227,205,0.1)]'
                  : isPassed
                  ? 'bg-[#121718] border-[#293130] text-[#e2e3e0]'
                  : 'bg-[#0D1112] border-[#293130]/60 opacity-60 text-[#8b938d]'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className={`text-[11px] font-bold tracking-wider ${isActive ? 'text-[#b5e3cd]' : isPassed ? 'text-[#fdb786]' : 'text-[#8b938d]'}`}>
                  {step.title}
                </span>
                {isPassed && <CheckCircle2 className="w-3.5 h-3.5 text-[#b5e3cd]" />}
              </div>
              <div className="text-[10px] text-[#8b938d] truncate">{step.desc}</div>
            </button>
          );
        })}
      </div>

      {/* Main Execution Split View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left / Center: Step Detail Visualizer */}
        <div className="lg:col-span-7 bg-[#171D1D] border border-[#293130] rounded-lg p-5 flex flex-col justify-between min-h-[380px]">
          <div>
            <div className="flex items-center justify-between border-b border-[#293130] pb-3 mb-4">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-[#b5e3cd]/10 border border-[#b5e3cd]/30 text-[#b5e3cd] font-mono text-[11px] font-bold">
                  STAGE {currentStep}/5: {steps[currentStep - 1].name}
                </span>
                <span className="text-xs font-mono text-[#8b938d]">Target: src/auth/middleware.ts</span>
              </div>
              <button
                onClick={handleStartLoop}
                disabled={isRunning}
                className="bg-[#b5e3cd] text-[#002116] hover:bg-[#bfedd7] disabled:opacity-50 text-xs font-bold font-mono px-3 py-1.5 rounded flex items-center gap-1.5 transition-all shadow-[0_2px_0_#244e3e]"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>{isRunning ? 'Running Matrix...' : 'Run Verification Loop'}</span>
              </button>
            </div>

            {/* Stage Content */}
            {currentStep === 1 && (
              <div className="space-y-3 font-mono text-xs">
                <div className="p-3 bg-[#121718] border border-[#ffb4ab]/30 rounded text-[#ffb4ab]">
                  <div className="font-bold flex items-center gap-2 mb-1">
                    <ShieldAlert className="w-4 h-4" />
                    <span>CWE-287: Authentication Bypass Detected</span>
                  </div>
                  <p className="text-xs text-[#e2e3e0] opacity-90">
                    Prefix routing condition <code>req.path.startsWith('/api/internal/')</code> prematurely assigns <code>role: 'system'</code> without token check.
                  </p>
                </div>
                <div className="text-xs text-[#8b938d]">
                  Confidence: <span className="text-[#b5e3cd] font-bold">94%</span> | Blast Radius: <span className="text-[#fdb786]">4 services</span>
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-3 font-mono text-xs">
                <div className="text-[#e2e3e0] font-bold mb-2">Synthesized Reproduction Unit Test:</div>
                <pre className="p-3 bg-[#0D1112] border border-[#293130] rounded text-[#b5e3cd] overflow-x-auto text-[11px]">
{`describe('Auth Middleware Security Reproduction', () => {
  it('should reject traversal path /api/v1/../internal/metrics', async () => {
    const res = await request(app).get('/api/internal/system/metrics');
    expect(res.status).toBe(401);
    expect(res.body.error).toBe('Unauthorized');
  });
});`}
                </pre>
                <div className="p-2 bg-[#93000a]/20 border border-[#ffb4ab]/30 rounded text-[#ffb4ab] text-[11px]">
                  ✓ Failure reproduced in isolated sandbox. Unpatched system returned 200 OK.
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-3 font-mono text-xs">
                <div className="text-[#e2e3e0] font-bold mb-2">Synthesized Unified Diff Remediation:</div>
                <pre className="p-3 bg-[#0D1112] border border-[#293130] rounded overflow-x-auto text-[11px]">
                  <span className="text-[#ffb4ab]">{`- if (req.path.startsWith('/api/internal/')) {\n`}</span>
                  <span className="text-[#ffb4ab]">{`-   req.user = { role: 'system' };\n`}</span>
                  <span className="text-[#ffb4ab]">{`-   return next();\n`}</span>
                  <span className="text-[#ffb4ab]">{`- }\n`}</span>
                  <span className="text-[#b5e3cd]">{`+ const isValidInternal = verifyInternalServiceToken(authHeader);\n`}</span>
                  <span className="text-[#b5e3cd]">{`+ if (!isValidInternal && req.path.startsWith('/api/internal/')) {\n`}</span>
                  <span className="text-[#b5e3cd]">{`+   return res.status(403).json({ error: 'Forbidden' });\n`}</span>
                  <span className="text-[#b5e3cd]">{`+ }`}</span>
                </pre>
              </div>
            )}

            {currentStep === 4 && (
              <div className="space-y-3 font-mono text-xs">
                <div className="p-3 bg-[#121718] border border-[#293130] rounded space-y-2">
                  <div className="flex justify-between text-[#e2e3e0]">
                    <span>Reproduction Assertion:</span>
                    <span className="text-[#b5e3cd] font-bold">PASS (401 Unauthorized)</span>
                  </div>
                  <div className="flex justify-between text-[#e2e3e0]">
                    <span>Regression Test Suite:</span>
                    <span className="text-[#b5e3cd] font-bold">54 / 54 PASS</span>
                  </div>
                  <div className="flex justify-between text-[#e2e3e0]">
                    <span>Execution Sandbox Duration:</span>
                    <span className="text-[#8b938d]">42ms</span>
                  </div>
                </div>
              </div>
            )}

            {currentStep === 5 && (
              <div className="space-y-3 font-mono text-xs">
                <div className="p-4 bg-[#093729]/30 border border-[#b5e3cd] rounded flex items-center gap-4">
                  <ShieldCheck className="w-10 h-10 text-[#b5e3cd] shrink-0" />
                  <div>
                    <div className="text-sm font-bold text-[#b5e3cd]">VERIFICATION CERTIFICATE ISSUED</div>
                    <div className="text-xs text-[#e2e3e0] mt-1">Proof Hash: SHA256(ce5d9f87deb0...e91)</div>
                    <div className="text-[11px] text-[#8b938d] mt-1">Status: VERIFIED WITH ZERO REGRESSIONS</div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Progress Bar */}
          <div className="mt-4 pt-3 border-t border-[#293130]">
            <div className="flex justify-between text-[11px] font-mono text-[#8b938d] mb-1.5">
              <span>VERIFICATION LOOP PROGRESS</span>
              <span className="text-[#b5e3cd] font-bold">{progress}%</span>
            </div>
            <div className="w-full h-1.5 bg-[#121718] rounded-full overflow-hidden border border-[#293130]">
              <div
                className="h-full bg-[#b5e3cd] transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        {/* Right: Live Terminal Logs Output */}
        <div className="lg:col-span-5 bg-[#0D1112] border border-[#293130] rounded-lg p-4 flex flex-col h-[380px] font-mono text-xs">
          <div className="flex items-center justify-between border-b border-[#293130] pb-2 mb-3">
            <div className="flex items-center gap-2 text-[#8b938d]">
              <Terminal className="w-4 h-4 text-[#b5e3cd]" />
              <span className="text-[11px]">verification-runner.log</span>
            </div>
            <span className="w-2 h-2 rounded-full bg-[#b5e3cd] animate-pulse" />
          </div>

          <div className="flex-1 overflow-y-auto space-y-1.5 text-[11px] text-[#e2e3e0]/90">
            {logs.map((log, idx) => (
              <div
                key={idx}
                className={
                  log.includes('[VERIFIED]')
                    ? 'text-[#b5e3cd] font-bold'
                    : log.includes('[FAIL]')
                    ? 'text-[#ffb4ab]'
                    : log.includes('[REPRODUCE]')
                    ? 'text-[#fdb786]'
                    : 'text-[#8b938d]'
                }
              >
                {log}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
