# FORGE AI — Software Verification Platform

<div align="center">

```
  ███████╗ ██████╗ ██████╗  ██████╗ ███████╗
  ██╔════╝██╔═══██╗██╔══██╗██╔════╝ ██╔════╝
  █████╗  ██║   ██║██████╔╝██║  ███╗█████╗  
  ██╔══╝  ██║   ██║██╔══██╗██║   ██║██╔══╝  
  ██║     ╚██████╔╝██║  ██║╚██████╔╝███████╗
  ╚═╝      ╚═════╝ ╚═╝  ╚═╝ ╚═════╝ ╚══════╝
```

**"AI can write the code. FORGE proves it works."**

[![CI / Verification Tests](https://img.shields.io/badge/verification%20matrix-passing-emerald.svg)](https://github.com/forge-verification/forge)
[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Python](https://img.shields.io/badge/python-3.10%2B-blue.svg)](https://www.python.org/)
[![Next.js](https://img.shields.io/badge/next.js-14.2-black.svg)](https://nextjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.111-009688.svg)](https://fastapi.tiangolo.com/)

</div>

---

## ⚡ The Mission & Problem

AI-assisted software development is accelerating at exponential speed. Thousands of lines of code and pull requests are synthesized daily by Large Language Models. 

However, **AI-generated code introduces subtle, high-risk vulnerabilities and edge-case bugs**:
* Authentication logic bypasses (e.g. CWE-287)
* Direct SQL injection vulnerabilities (CWE-89)
* Hardcoded credentials and connection strings (CWE-798)
* Uncaught asynchronous exception unhandled promise rejections
* Zero-coverage critical paths and circular dependency deadlocks

### The Verification Loop
FORGE resolves this challenge with an autonomous 5-stage verification loop:

```
  ┌──────────────┐
  │  1. DETECT   │ ──► AST & Security Anomaly Pinpointed
  └──────┬───────┘
         ▼
  ┌──────────────┐
  │ 2. REPRODUCE │ ──► Deterministic Unit Test Synthesized (401 Expected vs 200 OK)
  └──────┬───────┘
         ▼
  ┌──────────────┐
  │    3. FIX    │ ──► Unified Diff Remediation Patch Synthesized
  └──────┬───────┘
         ▼
  ┌──────────────┐
  │   4. TEST    │ ──► Sandboxed Reproduction & 54+ Regression Assertions
  └──────┬───────┘
         ▼
  ┌──────────────┐
  │  5. VERIFY   │ ──► Cryptographic SHA-256 Proof Certificate Issued
  └──────────────┘
```

Never accept unsupported AI claims without **reproducible, mathematically proven evidence**.

---

## 🛠️ Architecture & Monorepo Structure

```
.
├── apps/
│   ├── api/                     # FastAPI Async Backend Application
│   │   ├── models/              # SQLAlchemy Async Models (Users, Repositories, Findings, Evidence)
│   │   ├── routers/             # Endpoints: auth, findings, verification, dependencies, architecture, reports
│   │   └── schemas/             # Strict Pydantic V2 validated response contracts
│   └── web/                     # Next.js 14 Web Application (App Router, Tailwind CSS, Stitch Design System)
│       ├── src/app/             # Landing, Dashboard, Findings, 3-Column Split View, Verification Workspace
│       ├── src/components/      # CodeViewer, VerificationTimeline, ArchitectureGraph, BlastRadiusGraph
│       └── src/lib/api.ts       # Full API Client with Zero-Auth Demo Fallbacks
├── engine/                      # Core Verification Engine
│   ├── analyzers/               # Pluggable Analyzers (Security CWE, Secrets, AST Smells, Dependencies, Test Gaps)
│   ├── verification/            # Reproducer, PatchSynthesizer, SandboxRunner, EvidenceCollector (SHA-256 Proofs)
│   └── ai/                      # Anti-Injection Prompt Sanitizer & Google GenAI SDK Client
├── fixtures/demo_repo/          # Bundled zero-auth demo repository containing real verification vectors
├── cli/forge_cli.py             # Developer-first Standalone CLI Tool
├── tests/backend/               # Comprehensive Pytest Verification Suite
└── docker/                      # Dockerfiles & Multi-service Compose Configuration
```

---

## 🚀 Quick Start

### 1. Prerequisites
* Python 3.10+
* Node.js 18+ & npm
* Git

### 2. Clone & Install
```bash
git clone https://github.com/forge-verification/forge.git
cd "Forge AI Verification Platform"

# Backend setup
pip install -r apps/api/requirements.txt

# Frontend setup
npm install --prefix apps/web
```

### 3. Run Backend & Frontend Locally
```bash
# Terminal 1: Start FastAPI Engine
python -m uvicorn apps.api.main:app --reload --port 8000

# Terminal 2: Start Next.js Web App
npm run dev --prefix apps/web
```

Open **http://localhost:3000** in your browser.

---

## 🐳 Docker Compose Quickstart

Run the full production stack (Next.js, FastAPI, PostgreSQL, Redis) with a single command:

```bash
docker-compose up --build
```

---

## 💻 FORGE CLI Usage

You can scan and verify any local or remote repository directly from your terminal:

```bash
# Run full static scan across all pluggable analyzers
python -m cli.forge_cli scan ./fixtures/demo_repo

# Execute formal 5-step verification loop on specific finding ID
python -m cli.forge_cli verify SEC-402
```

---

## 🧪 Running Automated Tests

```bash
# Run all analyzer, verification loop, and API endpoint tests
python -m pytest tests/backend

# Run frontend build validation
npm run build --prefix apps/web
```

---

## 📄 License & Security

FORGE is licensed under the [Apache 2.0 License](LICENSE).  
For vulnerability disclosures, please review [SECURITY.md](SECURITY.md).
