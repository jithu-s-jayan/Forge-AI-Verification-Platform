'use client';

import React, { useState } from 'react';
import { Copy, Check, FileCode } from 'lucide-react';

interface CodeViewerProps {
  filename: string;
  code: string;
  highlightLineStart?: number;
  highlightLineEnd?: number;
  highlightType?: 'error' | 'success' | 'warning';
}

export default function CodeViewer({
  filename,
  code,
  highlightLineStart = 14,
  highlightLineEnd = 18,
  highlightType = 'error',
}: CodeViewerProps) {
  const [copied, setCopied] = useState(false);

  const lines = code.split('\n');

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const highlightBorder =
    highlightType === 'error'
      ? 'border-l-2 border-[#ffb4ab] bg-[#93000a]/15 text-[#ffb4ab]'
      : highlightType === 'success'
      ? 'border-l-2 border-[#b5e3cd] bg-[#2a5444]/20 text-[#b5e3cd]'
      : 'border-l-2 border-[#fdb786] bg-[#6d3d16]/20 text-[#fdb786]';

  return (
    <div className="bg-[#121718] border border-[#293130] rounded-lg overflow-hidden flex flex-col h-full">
      {/* File Tab Header */}
      <div className="h-10 bg-[#171D1D] border-b border-[#293130] flex items-center justify-between px-4 shrink-0">
        <div className="flex items-center gap-2">
          <FileCode className="w-4 h-4 text-[#8b938d]" />
          <span className="text-xs font-mono text-[#e2e3e0]">{filename}</span>
        </div>
        <button
          onClick={handleCopy}
          className="text-[#8b938d] hover:text-[#b5e3cd] transition-colors p-1.5 rounded hover:bg-[#1e201f]"
          title="Copy code"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-[#b5e3cd]" /> : <Copy className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Code Area with Line Numbers */}
      <div className="flex-1 overflow-auto bg-[#0D1112] font-mono text-xs leading-relaxed flex select-text">
        {/* Line numbers gutter */}
        <div className="w-12 bg-[#121718] border-r border-[#293130] text-right py-3 pr-3 text-[#8b938d] select-none shrink-0 opacity-60">
          {lines.map((_, i) => {
            const lineNum = i + 1;
            const isHighlighted = lineNum >= highlightLineStart && lineNum <= highlightLineEnd;
            return (
              <div
                key={i}
                className={isHighlighted ? 'text-[#ffb4ab] font-bold opacity-100' : ''}
              >
                {lineNum}
              </div>
            );
          })}
        </div>

        {/* Code Content */}
        <div className="flex-1 py-3 px-4 overflow-x-auto">
          {lines.map((line, i) => {
            const lineNum = i + 1;
            const isHighlighted = lineNum >= highlightLineStart && lineNum <= highlightLineEnd;

            return (
              <div
                key={i}
                className={`whitespace-pre px-2 -mx-2 rounded-sm ${
                  isHighlighted ? highlightBorder : 'text-[#e2e3e0]'
                }`}
              >
                {line || ' '}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
