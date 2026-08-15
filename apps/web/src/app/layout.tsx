'use client';

import React, { useState } from 'react';
import './globals.css';
import TopBar from '../components/layout/TopBar';
import SideNav from '../components/layout/SideNav';
import CommandPalette from '../components/layout/CommandPalette';
import AnalyzeRepositoryModal from '../components/repositories/AnalyzeRepositoryModal';
import { usePathname } from 'next/navigation';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [isCmdOpen, setIsCmdOpen] = useState(false);
  const [isAnalyzeModalOpen, setIsAnalyzeModalOpen] = useState(false);
  const pathname = usePathname();
  const isLandingPage = pathname === '/';

  return (
    <html lang="en" className="dark">
      <head>
        <title>FORGE AI - Software Verification Platform</title>
        <meta
          name="description"
          content="AI can write the code. FORGE proves it works. Autonomous code analysis, deterministic reproduction, patch synthesis, and verification loops."
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#0D1112] text-[#e2e3e0] antialiased selection:bg-[#b5e3cd] selection:text-[#002116]">
        {/* Command Palette */}
        <CommandPalette
          isOpen={isCmdOpen}
          onClose={() => setIsCmdOpen(false)}
          onOpenAnalyzeModal={() => {
            setIsCmdOpen(false);
            setIsAnalyzeModalOpen(true);
          }}
        />

        {/* Global Analyze Repository Modal */}
        <AnalyzeRepositoryModal
          isOpen={isAnalyzeModalOpen}
          onClose={() => setIsAnalyzeModalOpen(false)}
          onSuccess={() => {
            // modal handles redirect options
          }}
        />

        {isLandingPage ? (
          /* Landing page full layout */
          <div className="min-h-screen flex flex-col">{children}</div>
        ) : (
          /* Application Workspace split-pane layout */
          <div className="min-h-screen flex flex-col">
            <TopBar
              onOpenCommandPalette={() => setIsCmdOpen(true)}
              onOpenAnalyzeModal={() => setIsAnalyzeModalOpen(true)}
            />
            <div className="flex flex-1 pt-16">
              <SideNav onNewAnalysis={() => setIsAnalyzeModalOpen(true)} />
              <main className="flex-1 ml-64 p-6 overflow-y-auto min-h-[calc(100vh-4rem)]">
                {children}
              </main>
            </div>
          </div>
        )}
      </body>
    </html>
  );
}
