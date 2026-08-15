'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, Filter, Folder, ArrowRight, ShieldCheck, Check } from 'lucide-react';
import { fetchFindings, triageFinding } from '../../lib/api';
import { Finding, FindingSeverity, FindingCategory } from '../../types';

export default function FindingsPage() {
  const [findings, setFindings] = useState<Finding[]>([]);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [selectedSeverity, setSelectedSeverity] = useState<string>('ALL');
  const [loading, setLoading] = useState(true);

  const categories = ['ALL', 'SECURITY', 'QUALITY', 'TESTING', 'DEPENDENCY', 'ARCHITECTURE'];
  const severities = ['ALL', 'CRITICAL', 'HIGH', 'MEDIUM', 'LOW'];

  useEffect(() => {
    async function load() {
      const data = await fetchFindings({
        category: selectedCategory !== 'ALL' ? selectedCategory : undefined,
        severity: selectedSeverity !== 'ALL' ? selectedSeverity : undefined,
        search: search || undefined
      });
      setFindings(data);
      setLoading(false);
    }
    load();
  }, [selectedCategory, selectedSeverity, search]);

  const handleTriage = async (e: React.MouseEvent, id: string, status: string) => {
    e.preventDefault();
    e.stopPropagation();
    await triageFinding(id, status);
    setFindings(prev =>
      prev.map(f => (f.id === id ? { ...f, verification_status: status as any } : f))
    );
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#293130] pb-4">
        <div>
          <h1 className="text-2xl font-bold text-[#e2e3e0] tracking-tight">Identified Findings</h1>
          <p className="text-xs text-[#8b938d] mt-1">
            Review, triage, and trigger automated verification loops across all codebase anomalies.
          </p>
        </div>

        {/* Search & Filter Controls */}
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-[#8b938d] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Search findings or files..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full bg-[#111412] border border-[#293130] focus:border-[#b5e3cd] text-xs text-[#e2e3e0] pl-9 pr-3 py-1.5 rounded outline-none font-mono placeholder-[#8b938d] transition-colors"
            />
          </div>

          <div className="flex items-center gap-1 bg-[#111412] border border-[#293130] p-0.5 rounded text-xs font-mono">
            {severities.map(sev => (
              <button
                key={sev}
                onClick={() => setSelectedSeverity(sev)}
                className={`px-2.5 py-1 rounded transition-colors text-[11px] ${
                  selectedSeverity === sev
                    ? 'bg-[#1e201f] text-[#b5e3cd] font-bold border border-[#293130]'
                    : 'text-[#8b938d] hover:text-[#e2e3e0]'
                }`}
              >
                {sev}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs font-mono border-b border-[#293130]">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 rounded-t transition-all ${
              selectedCategory === cat
                ? 'bg-[#171D1D] text-[#b5e3cd] border-b-2 border-[#b5e3cd] font-bold'
                : 'text-[#8b938d] hover:text-[#e2e3e0]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Findings Table matching Stitch Findings Screen */}
      <div className="bg-[#171D1D] border border-[#293130] rounded-lg overflow-hidden">
        {/* Table Header */}
        <div className="grid grid-cols-12 gap-3 p-3 bg-[#121718] border-b border-[#293130] text-[11px] font-mono uppercase text-[#8b938d]">
          <div className="col-span-2">Severity</div>
          <div className="col-span-4">Finding & Title</div>
          <div className="col-span-4">Location</div>
          <div className="col-span-2 text-right pr-2">Status / Action</div>
        </div>

        {/* Findings Rows */}
        <div className="divide-y divide-[#293130]">
          {findings.length === 0 ? (
            <div className="p-8 text-center text-xs font-mono text-[#8b938d]">
              No findings match your current filters.
            </div>
          ) : (
            findings.map(f => (
              <Link
                key={f.id}
                href={`/findings/${f.id}`}
                className="grid grid-cols-12 gap-3 p-3 hover:bg-[#121718] transition-colors items-center group block"
              >
                {/* Severity */}
                <div className="col-span-2 flex items-center">
                  <span
                    className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded tracking-wide ${
                      f.severity === 'CRITICAL'
                        ? 'bg-[#93000a] text-[#ffdad6]'
                        : f.severity === 'HIGH'
                        ? 'bg-[#4d2523] text-[#ffcdca]'
                        : f.severity === 'MEDIUM'
                        ? 'bg-[#6d3d16] text-[#fdb786]'
                        : 'bg-[#2a5444] text-[#b5e3cd]'
                    }`}
                  >
                    {f.severity}
                  </span>
                </div>

                {/* Title */}
                <div className="col-span-4">
                  <div className="text-xs font-medium text-[#e2e3e0] group-hover:text-[#b5e3cd] transition-colors">
                    {f.title}
                  </div>
                  {f.cwe_id && (
                    <div className="text-[10px] font-mono text-[#8b938d] mt-0.5">
                      {f.cwe_id}
                    </div>
                  )}
                </div>

                {/* Location */}
                <div className="col-span-4 flex items-center gap-1.5 text-xs font-mono text-[#8b938d] truncate">
                  <Folder className="w-3.5 h-3.5 shrink-0 text-[#8b938d]" />
                  <span className="truncate">{f.file}:{f.line_start}</span>
                </div>

                {/* Action / Triage */}
                <div className="col-span-2 flex items-center justify-end gap-2 pr-2">
                  <span
                    className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                      f.verification_status === 'VERIFIED'
                        ? 'bg-[#093729] text-[#b5e3cd] border-[#b5e3cd]'
                        : 'bg-[#111412] text-[#8b938d] border-[#293130]'
                    }`}
                  >
                    {f.verification_status}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#8b938d] group-hover:text-[#b5e3cd] transition-colors" />
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
