'use client';

import React from 'react';
import BlastRadiusGraph from '../../components/graphs/BlastRadiusGraph';
import { Package, ShieldAlert, CheckCircle2, AlertTriangle, ExternalLink } from 'lucide-react';

export default function DependenciesPage() {
  const deps = [
    {
      name: 'jsonwebtoken',
      version: '8.5.1',
      latest: '9.0.2',
      is_direct: true,
      has_vuln: true,
      cve: 'CVE-2022-23529',
      severity: 'HIGH',
      blast_nodes: 4,
      license: 'MIT'
    },
    {
      name: 'axios',
      version: '0.21.1',
      latest: '1.7.4',
      is_direct: true,
      has_vuln: true,
      cve: 'CVE-2023-45857',
      severity: 'MEDIUM',
      blast_nodes: 2,
      license: 'MIT'
    },
    {
      name: 'express',
      version: '4.19.2',
      latest: '4.19.2',
      is_direct: true,
      has_vuln: false,
      severity: 'NONE',
      blast_nodes: 6,
      license: 'MIT'
    },
    {
      name: 'pg',
      version: '8.12.0',
      latest: '8.12.0',
      is_direct: true,
      has_vuln: false,
      severity: 'NONE',
      blast_nodes: 2,
      license: 'MIT'
    },
    {
      name: 'ms',
      version: '2.1.3',
      latest: '2.1.3',
      is_direct: false,
      has_vuln: false,
      severity: 'NONE',
      blast_nodes: 1,
      license: 'MIT'
    }
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#293130] pb-4">
        <div>
          <h1 className="text-2xl font-bold text-[#e2e3e0] tracking-tight">Dependency Intelligence</h1>
          <p className="text-xs text-[#8b938d] mt-1">
            Track package health, CVE advisories, and downstream blast radius impact.
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs font-mono text-[#8b938d]">
          <span>TOTAL PACKAGES: 5</span>
          <span className="text-[#ffb4ab]">VULNERABILITIES: 2</span>
        </div>
      </div>

      {/* Interactive Blast Radius Graph */}
      <div className="bg-[#171D1D] border border-[#293130] rounded-lg p-5">
        <div className="flex items-center justify-between border-b border-[#293130] pb-3 mb-4">
          <div className="flex items-center gap-2">
            <Package className="w-4 h-4 text-[#b5e3cd]" />
            <span className="text-xs font-mono font-bold text-[#e2e3e0] uppercase">
              Vulnerability Blast Radius Map
            </span>
          </div>
          <span className="text-xs font-mono text-[#fdb786]">Target: jsonwebtoken@8.5.1</span>
        </div>

        <BlastRadiusGraph />
      </div>

      {/* Dependency Manifest Table */}
      <div className="bg-[#171D1D] border border-[#293130] rounded-lg overflow-hidden">
        <div className="grid grid-cols-12 gap-3 p-3 bg-[#121718] border-b border-[#293130] text-[11px] font-mono uppercase text-[#8b938d]">
          <div className="col-span-3">Package</div>
          <div className="col-span-2">Installed</div>
          <div className="col-span-2">Latest Clean</div>
          <div className="col-span-2">Type</div>
          <div className="col-span-3 text-right pr-2">Security Status</div>
        </div>

        <div className="divide-y divide-[#293130] font-mono text-xs">
          {deps.map((d, idx) => (
            <div key={idx} className="grid grid-cols-12 gap-3 p-3 hover:bg-[#121718] transition-colors items-center">
              <div className="col-span-3 flex items-center gap-2 font-bold text-[#e2e3e0]">
                <Package className="w-3.5 h-3.5 text-[#8b938d]" />
                <span>{d.name}</span>
              </div>
              <div className="col-span-2 text-[#8b938d]">{d.version}</div>
              <div className="col-span-2 text-[#b5e3cd]">{d.latest}</div>
              <div className="col-span-2 text-[#8b938d]">{d.is_direct ? 'Direct' : 'Transitive'}</div>
              <div className="col-span-3 flex items-center justify-end gap-2 pr-2">
                {d.has_vuln ? (
                  <span className="px-2 py-0.5 rounded bg-[#4d2523] text-[#ffcdca] text-[10px] font-bold">
                    {d.cve} ({d.severity})
                  </span>
                ) : (
                  <span className="px-2 py-0.5 rounded bg-[#093729] text-[#b5e3cd] text-[10px] font-bold">
                    Clean
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
