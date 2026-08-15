'use client';

import React from 'react';
import Link from 'next/link';
import { Search, Bell, Settings, Play, ShieldAlert, FolderGit2, Plus } from 'lucide-react';

interface TopBarProps {
  onOpenCommandPalette?: () => void;
  onOpenAnalyzeModal?: () => void;
  onExecuteRun?: () => void;
}

export default function TopBar({ onOpenCommandPalette, onOpenAnalyzeModal, onExecuteRun }: TopBarProps) {
  return (
    <header className="bg-[#111412] border-b border-[#293130] flex justify-between items-center w-full px-6 h-16 z-50 fixed top-0 left-0 right-0">
      {/* Brand & Search trigger */}
      <div className="flex items-center gap-6">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded bg-[#b5e3cd] text-[#002116] flex items-center justify-center font-bold text-lg tracking-tighter">
            F
          </div>
          <span className="font-bold text-lg text-[#b5e3cd] tracking-tight group-hover:brightness-110 transition-all">
            FORGE AI
          </span>
        </Link>

        {/* Global Search Bar / Command Palette Trigger */}
        <div
          onClick={onOpenCommandPalette}
          className="hidden md:flex items-center bg-[#0D1112] border border-[#293130] hover:border-[#b5e3cd]/50 rounded h-8 px-3 w-72 cursor-pointer transition-colors group"
        >
          <Search className="w-4 h-4 text-[#8b938d] group-hover:text-[#b5e3cd] transition-colors mr-2" />
          <span className="text-xs text-[#8b938d] flex-1">Search findings, files, commands...</span>
          <div className="flex gap-1 items-center">
            <kbd className="bg-[#1e201f] text-[#8b938d] border border-[#293130] rounded px-1.5 py-0.5 text-[10px] font-mono">
              ⌘K
            </kbd>
          </div>
        </div>
      </div>

      {/* Right-side quick controls */}
      <div className="flex items-center gap-4">
        <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-[#8b938d] bg-[#171D1D] border border-[#293130] px-2.5 py-1 rounded">
          <span className="w-2 h-2 rounded-full bg-[#b5e3cd] animate-pulse" />
          <span>VERIFICATION ENGINE: ACTIVE</span>
        </div>

        {/* Ingest / Analyze Repo button */}
        <button
          onClick={onOpenAnalyzeModal}
          className="bg-[#171D1D] hover:bg-[#1e201f] text-[#b5e3cd] border border-[#b5e3cd]/40 hover:border-[#b5e3cd] transition-all font-mono text-xs font-semibold px-3 py-2 rounded flex items-center gap-1.5"
          title="Paste and analyze your GitHub repository link"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Analyze Repository</span>
        </button>

        {/* Execute Run button */}
        <Link
          href="/verification"
          className="bg-[#b5e3cd] text-[#002116] hover:bg-[#bfedd7] transition-all font-semibold text-xs tracking-wider uppercase px-4 py-2 rounded flex items-center gap-1.5 shadow-[0_2px_0_#244e3e] active:translate-y-0.5 active:shadow-none"
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          <span>Execute Run</span>
        </Link>

        <div className="flex items-center gap-2 text-[#8b938d]">
          <button
            onClick={onOpenCommandPalette}
            className="p-2 hover:text-[#b5e3cd] transition-colors rounded hover:bg-[#1e201f]"
            title="Search Commands"
          >
            <Bell className="w-4 h-4" />
          </button>
          <Link
            href="/reports"
            className="p-2 hover:text-[#b5e3cd] transition-colors rounded hover:bg-[#1e201f]"
            title="Reports & Audits"
          >
            <Settings className="w-4 h-4" />
          </Link>
        </div>

        <div className="w-8 h-8 rounded-full border border-[#293130] overflow-hidden bg-[#1e201f] flex items-center justify-center shrink-0">
          <img
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
            alt="Alex Rivera"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </header>
  );
}
