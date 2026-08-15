'use client';

import React, { useState } from 'react';
import ReactFlow, { Background, Controls, Node, Edge } from 'reactflow';
import 'reactflow/dist/style.css';

const initialNodes: Node[] = [
  {
    id: '1',
    data: { label: '🌐 Next.js Web Client\n(Frontend SPA)' },
    position: { x: 40, y: 140 },
    style: { background: '#171D1D', color: '#b5e3cd', border: '1px solid #b5e3cd', padding: 10, borderRadius: 6, fontSize: 11, fontFamily: 'monospace' },
  },
  {
    id: '2',
    data: { label: '🛡️ API Gateway Proxy\n(TLS / Rate Limiting)' },
    position: { x: 260, y: 140 },
    style: { background: '#171D1D', color: '#e2e3e0', border: '1px solid #293130', padding: 10, borderRadius: 6, fontSize: 11, fontFamily: 'monospace' },
  },
  {
    id: '3',
    data: { label: '⚠️ Auth Middleware\n(CWE-287 Bypass Target)' },
    position: { x: 480, y: 60 },
    style: { background: '#4d2523', color: '#ffcdca', border: '1px solid #ffb4ab', padding: 10, borderRadius: 6, fontSize: 11, fontFamily: 'monospace' },
  },
  {
    id: '4',
    data: { label: '⚙️ Core API Service\n(Business Logic)' },
    position: { x: 480, y: 220 },
    style: { background: '#171D1D', color: '#e2e3e0', border: '1px solid #293130', padding: 10, borderRadius: 6, fontSize: 11, fontFamily: 'monospace' },
  },
  {
    id: '5',
    data: { label: '🗄️ PostgreSQL Database\n(Primary Persistence)' },
    position: { x: 720, y: 140 },
    style: { background: '#171D1D', color: '#b5e3cd', border: '1px solid #b5e3cd', padding: 10, borderRadius: 6, fontSize: 11, fontFamily: 'monospace' },
  },
  {
    id: '6',
    data: { label: '⚡ Celery Async Worker\n(Verification Queue)' },
    position: { x: 720, y: 260 },
    style: { background: '#171D1D', color: '#fdb786', border: '1px solid #6d3d16', padding: 10, borderRadius: 6, fontSize: 11, fontFamily: 'monospace' },
  },
];

const initialEdges: Edge[] = [
  { id: 'e1-2', source: '1', target: '2', animated: true, style: { stroke: '#b5e3cd', strokeWidth: 1.5 } },
  { id: 'e2-3', source: '2', target: '3', animated: true, style: { stroke: '#ffb4ab', strokeWidth: 1.5 } },
  { id: 'e2-4', source: '2', target: '4', style: { stroke: '#8b938d', strokeWidth: 1.5 } },
  { id: 'e3-4', source: '3', target: '4', style: { stroke: '#ffb4ab', strokeWidth: 1.5 } },
  { id: 'e4-5', source: '4', target: '5', style: { stroke: '#b5e3cd', strokeWidth: 1.5 } },
  { id: 'e4-6', source: '4', target: '6', style: { stroke: '#fdb786', strokeWidth: 1.5 } },
];

export default function ArchitectureGraph() {
  const [selectedNode, setSelectedNode] = useState<string | null>('3');

  return (
    <div className="h-[460px] w-full bg-[#0D1112] border border-[#293130] rounded-lg overflow-hidden relative">
      <div className="absolute top-3 left-3 z-10 bg-[#121718]/90 border border-[#293130] px-3 py-1.5 rounded font-mono text-[11px] text-[#e2e3e0] backdrop-blur-sm">
        Topology: <span className="text-[#b5e3cd]">Interactive Microservice Flow</span>
      </div>

      <ReactFlow
        nodes={initialNodes}
        edges={initialEdges}
        fitView
        onNodeClick={(_, node) => setSelectedNode(node.id)}
      >
        <Background color="#293130" gap={16} size={1} />
        <Controls className="bg-[#171D1D] border border-[#293130] text-[#e2e3e0] fill-[#e2e3e0]" />
      </ReactFlow>

      {/* Mini Inspector Overlay */}
      {selectedNode === '3' && (
        <div className="absolute bottom-3 right-3 z-10 w-72 bg-[#171D1D] border border-[#ffb4ab]/40 rounded-lg p-3 shadow-lg font-mono text-xs text-[#e2e3e0]">
          <div className="text-[11px] font-bold text-[#ffb4ab] flex items-center justify-between">
            <span>NODE: Auth Middleware</span>
            <span className="text-[10px] bg-[#93000a] text-white px-1.5 py-0.5 rounded">ATTENTION</span>
          </div>
          <p className="text-[11px] text-[#8b938d] mt-1">
            Impacted by CWE-287 Bypass. Direct pod ingress allows unauthenticated calls to match <code>/api/internal/</code>.
          </p>
          <div className="mt-2 text-[10px] text-[#b5e3cd]">
            Status: Remediation Diff Ready
          </div>
        </div>
      )}
    </div>
  );
}
