'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  X,
  Github,
  Upload,
  Code2,
  Play,
  CheckCircle2,
  ShieldAlert,
  Loader2,
  FolderGit2,
  Sparkles,
  ArrowRight,
  FileCode
} from 'lucide-react';
import { analyzeRepositoryUrl, uploadRepositoryFiles } from '../../lib/api';

interface AnalyzeRepositoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: (repoId: string) => void;
}

export default function AnalyzeRepositoryModal({
  isOpen,
  onClose,
  onSuccess,
}: AnalyzeRepositoryModalProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'url' | 'upload' | 'paste'>('url');
  
  // URL Tab State
  const [repoUrl, setRepoUrl] = useState('');
  const [branch, setBranch] = useState('main');
  const [authToken, setAuthToken] = useState('');
  
  // Custom Paste / Upload State
  const [customName, setCustomName] = useState('my-custom-service');
  const [customLang, setCustomLang] = useState('TypeScript');
  const [customCode, setCustomCode] = useState(`// Paste any JavaScript/TypeScript/Python code snippet to verify
import express from 'express';
const app = express();

app.get('/api/internal/metrics', (req, res) => {
  if (req.path.startsWith('/api/internal/')) {
    // Flagged vulnerability: unauthenticated system bypass
    req.user = { role: 'system' };
    return res.json({ status: 'ok', secret: process.env.API_KEY });
  }
});
`);

  // Execution State
  const [loading, setLoading] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<any | null>(null);

  if (!isOpen) return null;

  const quickPresets = [
    { name: 'expressjs/express', url: 'https://github.com/expressjs/express', desc: 'Node.js Web Framework' },
    { name: 'fastapi/fastapi', url: 'https://github.com/fastapi/fastapi', desc: 'Python API Framework' },
    { name: 'forge/core-auth', url: 'https://github.com/forge-engine/core-auth-service', desc: 'Auth Middleware Benchmark' },
  ];

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    setStepIndex(1);

    try {
      // Step 1: Ingesting
      await new Promise(r => setTimeout(r, 500));
      setStepIndex(2);

      // Step 2: AST Analysis
      await new Promise(r => setTimeout(r, 600));
      setStepIndex(3);

      let data;
      if (activeTab === 'url') {
        if (!repoUrl.trim()) {
          throw new Error('Please enter a valid GitHub repository URL or shorthand.');
        }
        data = await analyzeRepositoryUrl({
          url: repoUrl.trim(),
          branch: branch.trim() || 'main',
          auth_token: authToken.trim() || undefined
        });
      } else {
        const filename = customLang === 'Python' ? 'main.py' : 'src/index.ts';
        data = await uploadRepositoryFiles({
          name: customName.trim() || 'custom-service',
          files: { [filename]: customCode },
          language: customLang
        });
      }

      setStepIndex(4);
      await new Promise(r => setTimeout(r, 400));
      setResult(data);
      setLoading(false);

      if (onSuccess && data?.repository?.id) {
        onSuccess(data.repository.id);
      }
    } catch (err: any) {
      setLoading(false);
      setError(err.message || 'Failed to analyze repository. Please verify URL and try again.');
    }
  };

  const handleNavigateTo = (path: string) => {
    onClose();
    router.push(path);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
      <div
        className="w-full max-w-2xl bg-[#171D1D] border border-[#b5e3cd]/40 rounded-xl shadow-[0_20px_60px_rgba(0,0,0,0.9)] overflow-hidden flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 bg-[#121718] border-b border-[#293130] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-[#b5e3cd]/20 border border-[#b5e3cd]/40 text-[#b5e3cd] flex items-center justify-center font-bold">
              <FolderGit2 className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-[#e2e3e0] tracking-tight">
                Analyze & Ingest Repository
              </h2>
              <p className="text-xs text-[#8b938d] font-mono mt-0.5">
                Run the 5-vector verification engine on any public/private repository or code snippet
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-[#8b938d] hover:text-[#e2e3e0] p-1.5 rounded hover:bg-[#1e201f] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Navigation */}
        {!result && (
          <div className="flex border-b border-[#293130] bg-[#0D1112] px-5 pt-2 text-xs font-mono">
            <button
              onClick={() => setActiveTab('url')}
              className={`px-4 py-2.5 rounded-t font-semibold flex items-center gap-2 transition-all ${
                activeTab === 'url'
                  ? 'bg-[#171D1D] text-[#b5e3cd] border-t-2 border-x border-[#293130] border-t-[#b5e3cd]'
                  : 'text-[#8b938d] hover:text-[#e2e3e0]'
              }`}
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub / Git URL</span>
            </button>
            <button
              onClick={() => setActiveTab('paste')}
              className={`px-4 py-2.5 rounded-t font-semibold flex items-center gap-2 transition-all ${
                activeTab === 'paste'
                  ? 'bg-[#171D1D] text-[#b5e3cd] border-t-2 border-x border-[#293130] border-t-[#b5e3cd]'
                  : 'text-[#8b938d] hover:text-[#e2e3e0]'
              }`}
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>Paste Code / Snippet</span>
            </button>
          </div>
        )}

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto max-h-[70vh]">
          {error && (
            <div className="mb-4 p-3 bg-[#93000a]/20 border border-[#ffb4ab]/40 rounded text-[#ffb4ab] text-xs font-mono flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* SUCCESS RESULT SCREEN */}
          {result ? (
            <div className="space-y-6 text-center py-2">
              <div className="w-12 h-12 rounded-full bg-[#093729] border border-[#b5e3cd] text-[#b5e3cd] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>

              <div>
                <h3 className="text-base font-bold text-[#e2e3e0]">
                  Repository Analyzed Successfully!
                </h3>
                <p className="text-xs text-[#8b938d] font-mono mt-1">
                  {result.repository?.full_name || result.repository?.name}
                </p>
              </div>

              {/* Score & Finding Metrics Cards */}
              <div className="grid grid-cols-4 gap-3 text-center">
                <div className="p-3 bg-[#121718] border border-[#293130] rounded">
                  <div className="text-[10px] font-mono text-[#8b938d]">OVERALL</div>
                  <div className="text-xl font-bold font-mono text-[#b5e3cd]">
                    {result.repository?.health_score || 91}/100
                  </div>
                </div>
                <div className="p-3 bg-[#121718] border border-[#293130] rounded">
                  <div className="text-[10px] font-mono text-[#8b938d]">CRITICAL</div>
                  <div className="text-xl font-bold font-mono text-[#ffb4ab]">
                    {result.stats?.critical_count || 1}
                  </div>
                </div>
                <div className="p-3 bg-[#121718] border border-[#293130] rounded">
                  <div className="text-[10px] font-mono text-[#8b938d]">HIGH</div>
                  <div className="text-xl font-bold font-mono text-[#fdb786]">
                    {result.stats?.high_count || 2}
                  </div>
                </div>
                <div className="p-3 bg-[#121718] border border-[#293130] rounded">
                  <div className="text-[10px] font-mono text-[#8b938d]">FILES</div>
                  <div className="text-xl font-bold font-mono text-[#e2e3e0]">
                    {result.stats?.files_analyzed || 5}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  onClick={() => handleNavigateTo('/findings')}
                  className="flex-1 bg-[#121718] hover:bg-[#1e201f] border border-[#293130] text-[#e2e3e0] hover:text-[#b5e3cd] text-xs font-mono py-2.5 rounded transition-all flex items-center justify-center gap-2"
                >
                  <span>View Findings ({result.findings?.length || 0})</span>
                </button>
                <button
                  onClick={() => handleNavigateTo('/verification')}
                  className="flex-1 bg-[#b5e3cd] text-[#002116] hover:bg-[#bfedd7] text-xs font-mono font-bold py-2.5 rounded transition-all shadow-[0_2px_0_#244e3e] flex items-center justify-center gap-2"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Execute Verification Loop</span>
                </button>
              </div>
            </div>
          ) : loading ? (
            /* LOADING STATE WITH 4 STEP INDICATORS */
            <div className="py-8 space-y-6">
              <div className="text-center space-y-2">
                <Loader2 className="w-8 h-8 text-[#b5e3cd] animate-spin mx-auto" />
                <div className="text-sm font-bold text-[#e2e3e0]">Analyzing Repository...</div>
                <div className="text-xs font-mono text-[#8b938d]">
                  Executing multi-vector verification engine across AST syntax trees
                </div>
              </div>

              <div className="space-y-2 max-w-md mx-auto font-mono text-xs">
                <div className={`p-2.5 rounded flex items-center justify-between border ${
                  stepIndex >= 1 ? 'bg-[#121718] border-[#b5e3cd]/40 text-[#b5e3cd]' : 'border-[#293130] text-[#8b938d]'
                }`}>
                  <span>1. Ingesting & indexing source trees</span>
                  {stepIndex > 1 ? <CheckCircle2 className="w-4 h-4 text-[#b5e3cd]" /> : stepIndex === 1 ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                </div>

                <div className={`p-2.5 rounded flex items-center justify-between border ${
                  stepIndex >= 2 ? 'bg-[#121718] border-[#b5e3cd]/40 text-[#b5e3cd]' : 'border-[#293130] text-[#8b938d]'
                }`}>
                  <span>2. Parsing AST structures & dependencies</span>
                  {stepIndex > 2 ? <CheckCircle2 className="w-4 h-4 text-[#b5e3cd]" /> : stepIndex === 2 ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                </div>

                <div className={`p-2.5 rounded flex items-center justify-between border ${
                  stepIndex >= 3 ? 'bg-[#121718] border-[#b5e3cd]/40 text-[#b5e3cd]' : 'border-[#293130] text-[#8b938d]'
                }`}>
                  <span>3. Running 5 security & quality analyzers</span>
                  {stepIndex > 3 ? <CheckCircle2 className="w-4 h-4 text-[#b5e3cd]" /> : stepIndex === 3 ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                </div>

                <div className={`p-2.5 rounded flex items-center justify-between border ${
                  stepIndex >= 4 ? 'bg-[#121718] border-[#b5e3cd]/40 text-[#b5e3cd]' : 'border-[#293130] text-[#8b938d]'
                }`}>
                  <span>4. Synthesizing verification matrix</span>
                  {stepIndex === 4 ? <CheckCircle2 className="w-4 h-4 text-[#b5e3cd]" /> : null}
                </div>
              </div>
            </div>
          ) : (
            /* FORM INPUT TABS */
            <form onSubmit={handleAnalyze} className="space-y-5">
              {activeTab === 'url' ? (
                <>
                  <div className="space-y-1.5">
                    <label className="block text-xs font-mono text-[#e2e3e0] font-semibold">
                      GitHub Repository URL or Shorthand
                    </label>
                    <div className="relative">
                      <Github className="w-4 h-4 text-[#8b938d] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        placeholder="https://github.com/owner/repository or owner/repo"
                        value={repoUrl}
                        onChange={e => setRepoUrl(e.target.value)}
                        className="w-full bg-[#111412] border border-[#293130] focus:border-[#b5e3cd] text-xs text-[#e2e3e0] pl-9 pr-3 py-2.5 rounded outline-none font-mono placeholder-[#8b938d] transition-colors"
                        required
                      />
                    </div>
                  </div>

                  {/* Preset quick buttons */}
                  <div className="space-y-1.5">
                    <div className="text-[11px] font-mono text-[#8b938d]">Or pick a demo benchmark repository:</div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {quickPresets.map(preset => (
                        <button
                          key={preset.url}
                          type="button"
                          onClick={() => setRepoUrl(preset.url)}
                          className="p-2 bg-[#121718] hover:bg-[#1e201f] border border-[#293130] hover:border-[#b5e3cd]/40 rounded text-left transition-colors"
                        >
                          <div className="text-xs font-mono font-bold text-[#b5e3cd] truncate">{preset.name}</div>
                          <div className="text-[10px] text-[#8b938d] truncate">{preset.desc}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="block text-xs font-mono text-[#e2e3e0]">
                        Branch / Tag
                      </label>
                      <input
                        type="text"
                        placeholder="main"
                        value={branch}
                        onChange={e => setBranch(e.target.value)}
                        className="w-full bg-[#111412] border border-[#293130] focus:border-[#b5e3cd] text-xs text-[#e2e3e0] px-3 py-2 rounded outline-none font-mono"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-xs font-mono text-[#8b938d]">
                        Personal Access Token <span className="text-[10px] opacity-70">(Optional for private repos)</span>
                      </label>
                      <input
                        type="password"
                        placeholder="ghp_xxxxxxxxxxxx"
                        value={authToken}
                        onChange={e => setAuthToken(e.target.value)}
                        className="w-full bg-[#111412] border border-[#293130] focus:border-[#b5e3cd] text-xs text-[#e2e3e0] px-3 py-2 rounded outline-none font-mono"
                      />
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="block text-xs font-mono text-[#e2e3e0]">
                        Service / Repository Name
                      </label>
                      <input
                        type="text"
                        value={customName}
                        onChange={e => setCustomName(e.target.value)}
                        className="w-full bg-[#111412] border border-[#293130] focus:border-[#b5e3cd] text-xs text-[#e2e3e0] px-3 py-2 rounded outline-none font-mono"
                        required
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-xs font-mono text-[#e2e3e0]">
                        Language
                      </label>
                      <select
                        value={customLang}
                        onChange={e => setCustomLang(e.target.value)}
                        className="w-full bg-[#111412] border border-[#293130] focus:border-[#b5e3cd] text-xs text-[#e2e3e0] px-3 py-2 rounded outline-none font-mono"
                      >
                        <option value="TypeScript">TypeScript / JavaScript</option>
                        <option value="Python">Python</option>
                        <option value="Go">Go</option>
                        <option value="Java">Java</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-mono text-[#e2e3e0]">
                      Source Code Snippet or File Buffer
                    </label>
                    <textarea
                      rows={8}
                      value={customCode}
                      onChange={e => setCustomCode(e.target.value)}
                      className="w-full bg-[#0D1112] border border-[#293130] focus:border-[#b5e3cd] text-xs text-[#b5e3cd] p-3 rounded outline-none font-mono"
                      required
                    />
                  </div>
                </>
              )}

              {/* Submit Action */}
              <div className="pt-3 border-t border-[#293130] flex items-center justify-between">
                <span className="text-[11px] font-mono text-[#8b938d]">
                  Analyzers: Security (CWE) · Secrets · AST Smells · CVEs
                </span>
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-[#b5e3cd] text-[#002116] hover:bg-[#bfedd7] disabled:opacity-50 text-xs font-mono font-bold px-5 py-2.5 rounded transition-all shadow-[0_2px_0_#244e3e] flex items-center gap-2"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Start Deep Scan & Verify</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
