'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  FolderGit2,
  RefreshCw,
  SearchCheck,
  Shield,
  Layers,
  Package,
  FileText,
  Sparkles,
  Plus
} from 'lucide-react';

interface SideNavProps {
  onNewAnalysis?: () => void;
}

export default function SideNav({ onNewAnalysis }: SideNavProps) {
  const pathname = usePathname();

  const navItems = [
    { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { label: 'Repositories', href: '/repositories', icon: FolderGit2 },
    { label: 'Verification Loops', href: '/verification', icon: RefreshCw },
    { label: 'Findings', href: '/findings', icon: SearchCheck },
    { label: 'Security', href: '/security', icon: Shield },
    { label: 'Architecture', href: '/architecture', icon: Layers },
    { label: 'Dependencies', href: '/dependencies', icon: Package },
  ];

  const bottomItems = [
    { label: 'Reports & Audits', href: '/reports', icon: FileText },
    { label: 'Live Interactive Demo', href: '/demo', icon: Sparkles },
  ];

  return (
    <aside className="fixed left-0 top-0 pt-16 pb-6 w-64 h-screen bg-[#121718] border-r border-[#293130] flex flex-col z-40 select-none">
      {/* Brand Header */}
      <div className="px-6 py-4 border-b border-[#293130] mb-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-[#9ac7b2]/20 border border-[#9ac7b2]/40 text-[#b5e3cd] flex items-center justify-center font-bold">
            <Layers className="w-4 h-4 text-[#b5e3cd]" />
          </div>
          <div>
            <div className="font-semibold text-sm text-[#e2e3e0] tracking-tight">Forge AI</div>
            <div className="text-[11px] font-mono text-[#8b938d]">Precision Engineering</div>
          </div>
        </div>
      </div>

      {/* New Analysis Action Button */}
      <div className="px-4 mb-4">
        <button
          onClick={onNewAnalysis}
          className="w-full bg-[#171D1D] hover:bg-[#1e201f] border border-[#293130] hover:border-[#b5e3cd]/60 text-[#e2e3e0] hover:text-[#b5e3cd] transition-all px-3 py-2.5 rounded text-xs font-mono flex items-center justify-center gap-2 group shadow-sm"
        >
          <Plus className="w-4 h-4 text-[#b5e3cd] group-hover:rotate-90 transition-transform" />
          <span>+ Analyze Repository</span>
        </button>
      </div>

      {/* Navigation list */}
      <div className="flex-1 overflow-y-auto px-3 space-y-1">
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href + '/'));

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2 rounded text-xs transition-all duration-150 ${
                isActive
                  ? 'bg-[#6d3d16]/30 text-[#fdb786] border-r-2 border-[#b5e3cd] font-medium'
                  : 'text-[#8b938d] hover:text-[#e2e3e0] hover:bg-[#1e201f]'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-[#fdb786]' : 'text-[#8b938d]'}`} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>

      {/* Bottom Documentation & Demo Links */}
      <div className="mt-auto px-3 pt-3 border-t border-[#293130] space-y-1">
        {bottomItems.map(item => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2 rounded text-xs transition-all ${
                isActive
                  ? 'bg-[#6d3d16]/30 text-[#fdb786] border-r-2 border-[#b5e3cd] font-medium'
                  : 'text-[#8b938d] hover:text-[#e2e3e0] hover:bg-[#1e201f]'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </aside>
  );
}
