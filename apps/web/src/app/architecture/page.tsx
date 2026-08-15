'use client';

import React from 'react';
import ArchitectureGraph from '../../components/graphs/ArchitectureGraph';
import { Layers, ShieldCheck, Activity } from 'lucide-react';

export default function ArchitecturePage() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#293130] pb-4">
        <div>
          <h1 className="text-2xl font-bold text-[#e2e3e0] tracking-tight">System Architecture Map</h1>
          <p className="text-xs text-[#8b938d] mt-1">
            Inferred service topology, ingress routes, and component health scores across the codebase.
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs font-mono text-[#8b938d]">
          <span>NODES: 6</span>
          <span className="text-[#b5e3cd]">HEALTH SCORE: 94/100</span>
        </div>
      </div>

      {/* Interactive React Flow Architecture Graph */}
      <div className="bg-[#171D1D] border border-[#293130] rounded-lg p-5">
        <div className="flex items-center justify-between border-b border-[#293130] pb-3 mb-4">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#b5e3cd]" />
            <span className="text-xs font-mono font-bold text-[#e2e3e0] uppercase">
              Microservice & Boundary Topology
            </span>
          </div>
          <span className="text-xs font-mono text-[#8b938d]">Click any node for component inspection</span>
        </div>

        <ArchitectureGraph />
      </div>

      {/* Component Legend */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-[#121718] border border-[#293130] rounded p-4 font-mono text-xs">
          <div className="text-[#b5e3cd] font-bold mb-1">Frontend & Gateway</div>
          <p className="text-[11px] text-[#8b938d]">
            Next.js web client communicates through reverse proxy with TLS termination and rate limits.
          </p>
        </div>

        <div className="bg-[#121718] border border-[#293130] rounded p-4 font-mono text-xs">
          <div className="text-[#ffb4ab] font-bold mb-1">Auth Boundary (Impacted)</div>
          <p className="text-[11px] text-[#8b938d]">
            JWT middleware enforces identity before forwarding to core domain services.
          </p>
        </div>

        <div className="bg-[#121718] border border-[#293130] rounded p-4 font-mono text-xs">
          <div className="text-[#b5e3cd] font-bold mb-1">Persistence & Queues</div>
          <p className="text-[11px] text-[#8b938d]">
            PostgreSQL relational storage + Celery asynchronous workers handling background verification jobs.
          </p>
        </div>
      </div>
    </div>
  );
}
