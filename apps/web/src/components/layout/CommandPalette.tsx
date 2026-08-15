'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Search, ShieldAlert, FolderGit2, RefreshCw, Layers, Package, FileText, Sparkles, X, Plus } from 'lucide-react';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenAnalyzeModal?: () => void;
}

export default function CommandPalette({ isOpen, onClose, onOpenAnalyzeModal }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const router = useRouter();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const actions = [
    { label: 'Analyze Repository (Paste GitHub URL or Snippet)', action: 'analyze', icon: Plus, category: 'Actions' },
    { label: 'View All Findings (#402 Auth Bypass, SQLi, Secrets)', href: '/findings', icon: ShieldAlert, category: 'Findings' },
    { label: 'Execute Verification Loop (DETECT -> REPRODUCE -> FIX -> TEST -> VERIFY)', href: '/verification', icon: RefreshCw, category: 'Actions' },
    { label: 'System Overview Dashboard', href: '/dashboard', icon: Layers, category: 'Navigation' },
    { label: 'Connected Repositories & File Explorer', href: '/repositories', icon: FolderGit2, category: 'Navigation' },
    { label: 'Security Posture & CWE Distribution', href: '/security', icon: ShieldAlert, category: 'Navigation' },
    { label: 'Architecture Topology Graph', href: '/architecture', icon: Layers, category: 'Navigation' },
    { label: 'Dependency Intelligence & Blast Radius', href: '/dependencies', icon: Package, category: 'Navigation' },
    { label: 'Export Security & Quality Audit Report', href: '/reports', icon: FileText, category: 'Actions' },
    { label: 'Launch Interactive Demo Walkthrough', href: '/demo', icon: Sparkles, category: 'Actions' },
  ];

  const filtered = actions.filter(a =>
    a.label.toLowerCase().includes(query.toLowerCase()) ||
    a.category.toLowerCase().includes(query.toLowerCase())
  );

  const handleSelect = (item: any) => {
    onClose();
    if (item.action === 'analyze' && onOpenAnalyzeModal) {
      onOpenAnalyzeModal();
    } else if (item.href) {
      router.push(item.href);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 bg-black/60 backdrop-blur-sm p-4">
      <div
        className="w-full max-w-2xl bg-[#171D1D] border border-[#b5e3cd]/30 rounded-lg shadow-[0_16px_40px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        {/* Search header */}
        <div className="p-4 border-b border-[#293130] flex items-center gap-3 bg-[#121718]">
          <Search className="w-5 h-5 text-[#b5e3cd]" />
          <input
            autoFocus
            type="text"
            placeholder="Type a command, finding ID, repository URL, or file name..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            className="w-full bg-transparent border-none outline-none text-sm text-[#e2e3e0] placeholder-[#8b938d] font-mono"
          />
          <button onClick={onClose} className="text-[#8b938d] hover:text-[#e2e3e0]">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results list */}
        <div className="max-h-96 overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <div className="p-6 text-center text-xs text-[#8b938d] font-mono">
              No matching actions found for "{query}"
            </div>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  onClick={() => handleSelect(item)}
                  className="flex items-center justify-between p-3 rounded hover:bg-[#1e201f] hover:border-l-2 hover:border-[#b5e3cd] cursor-pointer transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4 text-[#8b938d] group-hover:text-[#b5e3cd]" />
                    <span className="text-xs text-[#e2e3e0] group-hover:text-white">{item.label}</span>
                  </div>
                  <span className="text-[10px] font-mono uppercase text-[#8b938d] bg-[#121718] border border-[#293130] px-2 py-0.5 rounded">
                    {item.category}
                  </span>
                </div>
              );
            })
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="p-2.5 bg-[#121718] border-t border-[#293130] flex justify-between text-[11px] text-[#8b938d] font-mono">
          <span>Navigate: ↑ ↓</span>
          <span>Select: ↵</span>
          <span>Close: ESC</span>
        </div>
      </div>
    </div>
  );
}
