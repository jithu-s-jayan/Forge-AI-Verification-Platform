'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ShieldCheck,
  Terminal,
  Layers,
  Code2,
  Cpu,
  Radar,
  RefreshCw,
  Wrench,
  FlaskConical,
  CheckCircle,
  FileCode,
  Github,
  Play,
  Plus
} from 'lucide-react';
import ShaderCanvas from '../components/ui/ShaderCanvas';
import AnalyzeRepositoryModal from '../components/repositories/AnalyzeRepositoryModal';

export default function LandingPage() {
  const [activeLoopIndex, setActiveLoopIndex] = useState(2); // 2 = DETECT
  const [isAnalyzeOpen, setIsAnalyzeOpen] = useState(false);

  const loopSteps = [
    { name: '1. CODE', icon: Code2, title: 'Untrusted Code Changes', desc: 'Code commits, PRs, and AI-generated patches ingested from repository branches.' },
    { name: '2. ANALYZE', icon: Cpu, title: 'Deep AST & Pattern Analysis', desc: 'Pluggable static analyzers inspect AST structures, dependencies, and syntax trees.' },
    { name: '3. DETECT', icon: Radar, title: 'High-Confidence Anomaly Detection', desc: 'Identifies CWE security vulnerabilities, logic smells, and test coverage gaps.' },
    { name: '4. REPRODUCE', icon: RefreshCw, title: 'Deterministic Test Synthesis', desc: 'Generates automated reproduction unit tests that trigger the failure in isolation.' },
    { name: '5. FIX', icon: Wrench, title: 'Surgical Patch Synthesis', desc: 'Synthesizes minimal unified diff patches that remedy root cause without regressions.' },
    { name: '6. TEST', icon: FlaskConical, title: 'Isolated Verification Matrix', desc: 'Executes reproduction and full regression test suite inside sandboxed runner.' },
    { name: '7. VERIFY', icon: CheckCircle, title: 'Cryptographic Proof Certificate', desc: 'Produces SHA-256 evidence record and promotes verified patch to merge-ready state.' },
  ];

  return (
    <div className="relative flex flex-col min-h-screen bg-[#0D1112] text-[#e2e3e0]">
      {/* Global Ingestion Modal */}
      <AnalyzeRepositoryModal
        isOpen={isAnalyzeOpen}
        onClose={() => setIsAnalyzeOpen(false)}
      />

      {/* Top Navbar */}
      <nav className="fixed top-0 left-0 right-0 h-16 bg-[#111412]/90 border-b border-[#293130] flex items-center justify-between px-6 z-50 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-[#b5e3cd] text-[#002116] flex items-center justify-center font-bold text-lg">
            F
          </div>
          <span className="font-bold text-lg text-[#b5e3cd] tracking-tight">FORGE AI</span>
          <span className="hidden sm:inline-block px-2 py-0.5 rounded bg-[#171D1D] border border-[#293130] text-[10px] font-mono text-[#8b938d]">
            v1.0.0
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-xs font-mono text-[#8b938d]">
          <Link href="#verification-loop" className="hover:text-[#b5e3cd] transition-colors">
            VERIFICATION LOOP
          </Link>
          <Link href="#architecture" className="hover:text-[#b5e3cd] transition-colors">
            ARCHITECTURE
          </Link>
          <Link href="#cli" className="hover:text-[#b5e3cd] transition-colors">
            CLI & ENGINE
          </Link>
          <Link href="/dashboard" className="hover:text-[#b5e3cd] transition-colors">
            DASHBOARD
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsAnalyzeOpen(true)}
            className="text-xs font-mono text-[#b5e3cd] hover:text-white border border-[#b5e3cd]/40 hover:border-[#b5e3cd] px-3 py-1.5 rounded transition-colors flex items-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Analyze Repo</span>
          </button>
          <Link
            href="/demo"
            className="text-xs font-mono text-[#e2e3e0] hover:text-[#b5e3cd] border border-[#293130] hover:border-[#b5e3cd]/50 px-3 py-1.5 rounded transition-colors hidden sm:inline-block"
          >
            Try Demo
          </Link>
          <Link
            href="/dashboard"
            className="bg-[#b5e3cd] text-[#002116] hover:bg-[#bfedd7] text-xs font-mono font-bold px-3.5 py-1.5 rounded transition-all shadow-[0_2px_0_#244e3e] flex items-center gap-1.5"
          >
            <span>Launch Platform</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </nav>

      {/* Hero Section with WebGL Shader */}
      <header className="relative pt-32 pb-20 px-6 min-h-[92vh] flex flex-col items-center justify-center text-center overflow-hidden border-b border-[#293130]">
        <ShaderCanvas />

        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 border border-[#b5e3cd]/30 rounded bg-[#171D1D]/80 backdrop-blur-md mb-6">
            <span className="w-2 h-2 rounded-full bg-[#b5e3cd] animate-pulse" />
            <span className="font-mono text-xs tracking-widest text-[#b5e3cd] uppercase">
              Open-Source Software Verification Platform
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-[#e2e3e0] leading-[1.15] mb-6">
            AI can write the code. <br />
            <span className="text-[#b5e3cd]">FORGE proves it works.</span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-[#c0c8c3] max-w-2xl font-normal leading-relaxed mb-8">
            Precision engineering requires absolute certainty. FORGE autonomously analyzes, reproduces, repairs, and cryptographically verifies software changes with mathematical validation loops.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <button
              onClick={() => setIsAnalyzeOpen(true)}
              className="bg-[#b5e3cd] text-[#002116] hover:bg-[#bfedd7] text-xs font-mono font-bold px-6 py-3 rounded flex items-center justify-center gap-2 transition-all shadow-[0_4px_0_#244e3e] active:translate-y-1 active:shadow-none"
            >
              <span>ANALYZE A REPOSITORY</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <Link
              href="/demo"
              className="bg-[#171D1D] hover:bg-[#1e201f] text-[#e2e3e0] border border-[#293130] hover:border-[#b5e3cd]/60 text-xs font-mono font-bold px-6 py-3 rounded flex items-center justify-center gap-2 transition-all"
            >
              <Play className="w-4 h-4 text-[#fdb786] fill-current" />
              <span>TRY LIVE DEMO</span>
            </Link>
          </div>

          {/* Terminal Mockup */}
          <div className="w-full max-w-4xl mt-14 bg-[#121718] border border-[#293130] rounded-lg shadow-[0_12px_40px_rgba(0,0,0,0.8)] overflow-hidden text-left">
            <div className="bg-[#171D1D] px-4 py-2 border-b border-[#293130] flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-[#ffb4ab]/40" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#fdb786]/40" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#b5e3cd]/40" />
              <span className="text-[11px] font-mono text-[#8b938d] ml-2">forge-verification-node ~ zsh</span>
            </div>
            <div className="p-4 font-mono text-xs text-[#e2e3e0] space-y-1.5">
              <p><span className="text-[#b5e3cd]">❯</span> forge scan --repository="github/core-auth-service"</p>
              <p className="text-[#8b938d]">[INFO] Ingesting 5 source files and AST nodes...</p>
              <p className="text-[#8b938d]">[DETECT] 1 Critical Finding flagged: CWE-287 Authentication Bypass</p>
              <p><span className="text-[#b5e3cd]">❯</span> forge verify start</p>
              <div className="mt-2 pl-3 border-l-2 border-[#b5e3cd]/40 space-y-1">
                <p className="text-[#b5e3cd]">Executing Verification Loop: Authentication Protocol V2</p>
                <p>├─ Static AST Analysis: <span className="text-[#b5e3cd]">PASS (12ms)</span></p>
                <p>├─ Deterministic Reproduction: <span className="text-[#fdb786]">PROVEN FAILED (401 Expected vs 200 OK)</span></p>
                <p>├─ Surgical Patch Synthesis: <span className="text-[#b5e3cd]">UNIFIED DIFF GENERATED</span></p>
                <p>└─ Sandboxed Regression Suite: <span className="text-[#b5e3cd] font-bold">55/55 ASSERTIONS PASSED [0 REGRESSIONS]</span></p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Verification Loop Interactive Section */}
      <section id="verification-loop" className="py-24 px-6 border-b border-[#293130] bg-[#111412]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#e2e3e0] mb-2 tracking-tight">
              The Verification Loop
            </h2>
            <p className="text-sm text-[#8b938d]">
              An autonomous cycle of analysis, deterministic reproduction, and isolated repair. Never trust AI claims without mathematical proof.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Step list */}
            <div className="lg:col-span-4 flex flex-col gap-2">
              {loopSteps.map((step, idx) => {
                const Icon = step.icon;
                const isActive = activeLoopIndex === idx;

                return (
                  <div
                    key={idx}
                    onClick={() => setActiveLoopIndex(idx)}
                    className={`p-3 rounded border text-xs font-mono cursor-pointer transition-all flex items-center justify-between ${
                      isActive
                        ? 'bg-[#171D1D] border-l-4 border-l-[#b5e3cd] border-[#293130] text-[#b5e3cd]'
                        : 'bg-[#121718] border-[#293130] text-[#8b938d] hover:bg-[#171D1D]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="w-4 h-4" />
                      <span className="font-semibold">{step.name}</span>
                    </div>
                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#b5e3cd]" />}
                  </div>
                );
              })}
            </div>

            {/* Visualizer Panel */}
            <div className="lg:col-span-8 bg-[#171D1D] border border-[#293130] rounded-lg p-6 flex flex-col justify-between min-h-[380px]">
              <div>
                <div className="flex items-center justify-between border-b border-[#293130] pb-3 mb-4">
                  <span className="font-mono text-xs text-[#b5e3cd] font-bold uppercase">
                    Stage {activeLoopIndex + 1}: {loopSteps[activeLoopIndex].title}
                  </span>
                  <span className="w-2 h-2 rounded-full bg-[#b5e3cd] animate-pulse" />
                </div>
                <p className="text-sm text-[#e2e3e0] mb-4">
                  {loopSteps[activeLoopIndex].desc}
                </p>

                {/* Code snippet mock */}
                <div className="p-4 bg-[#0D1112] border border-[#293130] rounded font-mono text-xs space-y-1 text-[#8b938d]">
                  <div className="text-[#8b938d] opacity-50">12  function authenticateUser(req, res) &#123;</div>
                  <div className="text-[#8b938d] opacity-50">13    const token = req.headers.authorization;</div>
                  <div className="bg-[#93000a]/20 text-[#ffb4ab] px-2 py-0.5 rounded border-l-2 border-[#ffb4ab]">
                    14    if (req.path.startsWith('/api/internal/')) return next(); // Vulnerability Flagged
                  </div>
                  <div className="bg-[#2a5444]/20 text-[#b5e3cd] px-2 py-0.5 rounded border-l-2 border-[#b5e3cd] mt-2">
                    15    const isValid = verifyInternalServiceToken(token); // Synthesized Fix
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#293130] flex justify-between items-center text-xs font-mono">
                <span className="text-[#8b938d]">Proof Standard: SHA-256 Validated</span>
                <Link href="/verification" className="text-[#b5e3cd] hover:underline flex items-center gap-1">
                  <span>Open Full Verification Workspace</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Grid Features */}
      <section id="architecture" className="py-24 px-6 border-b border-[#293130] bg-[#0D1112]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#e2e3e0] mb-8 tracking-tight">
            Complete Engineering Intelligence
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            {/* Architecture Mapping (Large Card) */}
            <div className="md:col-span-8 bg-[#171D1D] border border-[#293130] rounded-lg p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-base text-[#e2e3e0]">Architecture & Service Mapping</h3>
                  <Layers className="w-5 h-5 text-[#b5e3cd]" />
                </div>
                <p className="text-xs text-[#8b938d]">
                  Automatically infers service boundaries, API gateways, database dependencies, and circular references across distributed repositories.
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-[#293130]">
                <div className="flex gap-2 h-1.5 rounded-full overflow-hidden bg-[#121718]">
                  <div className="bg-[#b5e3cd] w-1/4" />
                  <div className="bg-[#fdb786] w-1/2" />
                  <div className="bg-[#414944] w-1/4" />
                </div>
                <div className="flex justify-between text-[10px] font-mono text-[#8b938d] mt-2">
                  <span>Core Services (25%)</span>
                  <span>Edge APIs (50%)</span>
                  <span>Persistence (25%)</span>
                </div>
              </div>
            </div>

            {/* Security Posture */}
            <div className="md:col-span-4 bg-[#171D1D] border border-[#293130] rounded-lg p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-base text-[#e2e3e0]">Security Posture</h3>
                  <ShieldCheck className="w-5 h-5 text-[#b5e3cd]" />
                </div>
                <p className="text-xs text-[#8b938d]">Continuous threat modeling applied directly to AST and package dependencies.</p>
              </div>
              <div className="flex items-baseline justify-between mt-6">
                <span className="text-4xl font-bold font-mono text-[#b5e3cd]">94/100</span>
                <span className="text-xs font-mono text-[#8b938d]">0 CVE Regressions</span>
              </div>
            </div>

            {/* Dependency Blast Radius */}
            <div className="md:col-span-4 bg-[#171D1D] border border-[#293130] rounded-lg p-6 flex flex-col justify-between">
              <div>
                <h3 className="font-bold text-base text-[#e2e3e0] mb-2">Dependency Blast Radius</h3>
                <p className="text-xs text-[#8b938d]">Trace downstream impact from vulnerable direct and transitive packages.</p>
              </div>
              <div className="mt-6 flex items-center justify-between font-mono text-xs text-[#fdb786]">
                <span>jsonwebtoken@8.5.1</span>
                <span>4 Impacted Nodes</span>
              </div>
            </div>

            {/* AI Reasoning Safety */}
            <div className="md:col-span-8 bg-[#171D1D] border border-[#293130] rounded-lg p-6 flex flex-col justify-between">
              <div>
                <h3 className="font-bold text-base text-[#e2e3e0] mb-2">Anti-Injection AI Safety</h3>
                <p className="text-xs text-[#8b938d]">
                  Strict cryptographic isolation separates untrusted repository source code from trusted verification directives. Raw AI outputs are validated against strict Pydantic schemas.
                </p>
              </div>
              <div className="mt-4 flex gap-4 text-xs font-mono text-[#b5e3cd]">
                <span>✓ Schema Validated Output</span>
                <span>✓ Sandboxed Execution</span>
                <span>✓ Zero Hallucinated Proofs</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CLI Section */}
      <section id="cli" className="py-20 px-6 border-b border-[#293130] bg-[#111412]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#e2e3e0] mb-4">
            Developer-First CLI & Docker Setup
          </h2>
          <p className="text-sm text-[#8b938d] max-w-xl mx-auto mb-8">
            Run FORGE directly in your CI/CD pipelines, pre-commit hooks, or local workstation terminal.
          </p>

          <div className="bg-[#0D1112] border border-[#293130] rounded-lg p-4 font-mono text-xs text-left text-[#b5e3cd] max-w-2xl mx-auto space-y-2">
            <p className="text-[#8b938d]"># Run local scan against any directory</p>
            <p>python -m cli.forge_cli scan ./src</p>
            <p className="text-[#8b938d] mt-2"># Execute verification loop on specific finding</p>
            <p>python -m cli.forge_cli verify SEC-402</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-[#0D1112] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8b938d] max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-2">
          <span className="font-bold text-[#e2e3e0]">FORGE AI</span>
          <span>— Precision Software Verification Platform</span>
        </div>
        <div className="flex items-center gap-6">
          <Link href="/dashboard" className="hover:text-[#b5e3cd]">Dashboard</Link>
          <Link href="/findings" className="hover:text-[#b5e3cd]">Findings</Link>
          <Link href="/reports" className="hover:text-[#b5e3cd]">Reports</Link>
          <Link href="/demo" className="hover:text-[#b5e3cd]">Demo Mode</Link>
        </div>
      </footer>
    </div>
  );
}
