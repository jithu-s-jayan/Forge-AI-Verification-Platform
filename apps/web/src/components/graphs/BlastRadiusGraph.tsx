'use client';

import React from 'react';
import ReactFlow, { Background, Controls, Node, Edge } from 'reactflow';
import 'reactflow/dist/style.css';

const blastNodes: Node[] = [
  {
    id: 'pkg',
    data: { label: '📦 jsonwebtoken@8.5.1\n(CVE-2022-23529)' },
    position: { x: 30, y: 120 },
    style: { background: '#4d2523', color: '#ffcdca', border: '1px solid #ffb4ab', padding: 10, borderRadius: 6, fontSize: 11, fontFamily: 'monospace' },
  },
  {
    id: 'file-auth',
    data: { label: '📄 src/auth/middleware.ts\n(Token Verification)' },
    position: { x: 260, y: 60 },
    style: { background: '#171D1D', color: '#ffb4ab', border: '1px solid #ffb4ab', padding: 10, borderRadius: 6, fontSize: 11, fontFamily: 'monospace' },
  },
  {
    id: 'file-routes',
    data: { label: '📄 src/api/routes.ts\n(Protected Endpoints)' },
    position: { x: 260, y: 180 },
    style: { background: '#171D1D', color: '#fdb786', border: '1px solid #fdb786', padding: 10, borderRadius: 6, fontSize: 11, fontFamily: 'monospace' },
  },
  {
    id: 'svc-gateway',
    data: { label: '🛡️ API Gateway Route\n(/api/internal/*)' },
    position: { x: 500, y: 60 },
    style: { background: '#171D1D', color: '#e2e3e0', border: '1px solid #293130', padding: 10, borderRadius: 6, fontSize: 11, fontFamily: 'monospace' },
  },
  {
    id: 'svc-db',
    data: { label: '🗄️ Database User Context\n(Elevated System Role)' },
    position: { x: 500, y: 180 },
    style: { background: '#171D1D', color: '#ffb4ab', border: '1px solid #ffb4ab', padding: 10, borderRadius: 6, fontSize: 11, fontFamily: 'monospace' },
  },
];

const blastEdges: Edge[] = [
  { id: 'b1-2', source: 'pkg', target: 'file-auth', animated: true, style: { stroke: '#ffb4ab', strokeWidth: 2 } },
  { id: 'b1-3', source: 'pkg', target: 'file-routes', animated: true, style: { stroke: '#fdb786', strokeWidth: 1.5 } },
  { id: 'b2-4', source: 'file-auth', target: 'svc-gateway', animated: true, style: { stroke: '#ffb4ab', strokeWidth: 2 } },
  { id: 'b3-5', source: 'file-routes', target: 'svc-db', animated: true, style: { stroke: '#ffb4ab', strokeWidth: 2 } },
];

export default function BlastRadiusGraph() {
  return (
    <div className="h-[420px] w-full bg-[#0D1112] border border-[#293130] rounded-lg overflow-hidden relative">
      <div className="absolute top-3 left-3 z-10 bg-[#121718]/90 border border-[#293130] px-3 py-1.5 rounded font-mono text-[11px] text-[#e2e3e0] backdrop-blur-sm">
        Blast Radius: <span className="text-[#ffb4ab]">4 Impacted Downstream Components</span>
      </div>

      <ReactFlow nodes={blastNodes} edges={blastEdges} fitView>
        <Background color="#293130" gap={16} size={1} />
        <Controls className="bg-[#171D1D] border border-[#293130] text-[#e2e3e0] fill-[#e2e3e0]" />
      </ReactFlow>
    </div>
  );
}
