<div align="center">

<p align="center">
  <img src="docs/assets/forge-hero-banner.png" alt="FORGE AI — Autonomous Software Verification Platform" width="100%" />
</p>

# ⚡ FORGE AI — Software Verification Platform

### *Autonomous Multi-Vector Code Verification, Deterministic Reproduction & Cryptographic Proofs*

<p align="center">
  <a href="#-live-interactive-demo"><strong>Explore Live Demo »</strong></a> ·
  <a href="#-quickstart-in-30-seconds"><strong>Quickstart</strong></a> ·
  <a href="#-the-5-stage-verification-loop"><strong>Verification Loop</strong></a> ·
  <a href="#-architecture--monorepo-map"><strong>Architecture</strong></a> ·
  <a href="https://github.com/jithu-s-jayan/Forge-AI-Verification-Platform/issues"><strong>Report Issue</strong></a>
</p>

<p align="center">
  <a href="https://github.com/jithu-s-jayan/Forge-AI-Verification-Platform/actions/workflows/ci.yml">
    <img src="https://img.shields.io/badge/CI%20Verification-Passing-00FF88?style=for-the-badge&logo=githubactions&logoColor=black" alt="CI Status" />
  </a>
  <a href="https://github.com/jithu-s-jayan/Forge-AI-Verification-Platform/actions/workflows/codeql.yml">
    <img src="https://img.shields.io/badge/CodeQL-Secured-22C55E?style=for-the-badge&logo=github&logoColor=white" alt="CodeQL" />
  </a>
  <a href="LICENSE">
    <img src="https://img.shields.io/badge/License-Apache%202.0-0ea5e9?style=for-the-badge" alt="License" />
  </a>
  <a href="https://nextjs.org/">
    <img src="https://img.shields.io/badge/Next.js-14.2-black?style=for-the-badge&logo=next.js" alt="Next.js" />
  </a>
  <a href="https://fastapi.tiangolo.com/">
    <img src="https://img.shields.io/badge/FastAPI-0.111-009688?style=for-the-badge&logo=fastapi" alt="FastAPI" />
  </a>
  <a href="https://www.python.org/">
    <img src="https://img.shields.io/badge/Python-3.10%2B-3776AB?style=for-the-badge&logo=python&logoColor=white" alt="Python" />
  </a>
</p>

<p align="center">
  <a href="https://vercel.com/new/clone?repository-url=https://github.com/jithu-s-jayan/Forge-AI-Verification-Platform">
    <img src="https://vercel.com/button" alt="Deploy with Vercel" height="36" />
  </a>
</p>

</div>

---

## 💡 The Core Problem & Mission

AI code generation is accelerating exponentially. Billions of lines of code and pull requests are synthesized daily by LLMs.

However, **LLM-generated code frequently contains subtle, critical security vulnerabilities and silent edge-case regressions**:
- 🚨 **Authentication Bypasses** (e.g. CWE-287 unauthenticated internal routing)
- 💉 **Direct SQL Injections** (CWE-89 unescaped parameter interpolation)
- 🔑 **Committed Hardcoded Secrets** (CWE-798 plaintext credentials)
- 💥 **Unhandled Async Rejections** (Crashes under production traffic load)
- 🕳️ **Zero-Coverage Critical Paths** (Unmonitored mission-critical functions)

> **FORGE's Motto:** *"AI can write the code. FORGE proves it works."*  
> Never accept untested AI claims without **reproducible, mathematically proven evidence**.

---

## 🚀 Live Interactive Demo

FORGE features a **Zero-Auth Interactive Demo Mode** allowing anyone to explore the complete verification workspace directly in their browser.

### 🌐 Instant Deployment & Web Access
* **1-Click Vercel Deploy**: Click the Deploy button above to deploy your own instance to Vercel in 15 seconds.
* **Instant Local Interactive Demo**:
  ```bash
  # Clone & start the web application in 2 commands
  git clone https://github.com/jithu-s-jayan/Forge-AI-Verification-Platform.git
  cd "Forge AI Verification Platform"
  npm install --prefix apps/web && npm run dev --prefix apps/web
  ```
  Open **[http://localhost:3000](http://localhost:3000)** to launch the landing page and interactive demo!

---

## 🔄 The 5-Stage Verification Loop

FORGE does not simply flag static warnings — it executes an **autonomous 5-stage verification loop** with deterministic test execution and cryptographic proof generation:

```mermaid
flowchart LR
    A["1. 🔍 DETECT<br/><b>AST & CWE Pinpointed</b>"] --> B["2. 🧪 REPRODUCE<br/><b>Unit Test Synthesized</b>"]
    B --> C["3. 🩹 FIX<br/><b>Unified Diff Patch</b>"]
    C --> D["4. ⚡ TEST<br/><b>Sandbox & 54+ Tests</b>"]
    D --> E["5. 📜 VERIFY<br/><b>SHA-256 Certificate</b>"]

    style A fill:#0d1117,stroke:#30363d,stroke-width:2px,color:#fff
    style B fill:#0d1117,stroke:#f59e0b,stroke-width:2px,color:#f59e0b
    style C fill:#0d1117,stroke:#3b82f6,stroke-width:2px,color:#3b82f6
    style D fill:#0d1117,stroke:#8b5cf6,stroke-width:2px,color:#8b5cf6
    style E fill:#0d1117,stroke:#10b981,stroke-width:2px,color:#10b981
```

1. **DETECT**: Multi-vector static analyzers parse AST syntax trees to detect security flaws, secrets, quality anti-patterns, dependency CVEs, and coverage blindspots.
2. **REPRODUCE**: The engine generates a **deterministic reproduction test** proving the bug exists (e.g. asserts `401 Unauthorized` but receives `200 OK`).
3. **FIX**: Generates a unified diff patch adhering to zero-regression architectural boundaries.
4. **TEST**: Applies the patch in an isolated sandbox, re-runs the reproduction test, and executes full regression suites.
5. **VERIFY**: Issues a tamper-evident **SHA-256 cryptographic verification certificate** sealing the evidence chain.

---

## ✨ Key Capabilities & Features

| Feature | Description | Status |
| :--- | :--- | :---: |
| **🛡️ 5 Pluggable Analyzers** | Security (CWE), Hardcoded Secrets, AST Smells, Dependencies, and Test Gaps | ![Ready](https://img.shields.io/badge/-READY-00FF88?style=flat-square) |
| **🔬 Deterministic Test Synthesizer** | Automatically writes Jest/Pytest reproduction tests | ![Ready](https://img.shields.io/badge/-READY-00FF88?style=flat-square) |
| **🩹 Unified Diff Patch Generator** | Safe multi-line patch synthesis with preview & 1-click apply | ![Ready](https://img.shields.io/badge/-READY-00FF88?style=flat-square) |
| **🕸️ Interactive Blast Radius Graph** | Visual node graph mapping component ripple effects & dependencies | ![Ready](https://img.shields.io/badge/-READY-00FF88?style=flat-square) |
| **📜 SHA-256 Evidence Certificates** | Cryptographic verification proof exports in JSON and PDF/Markdown | ![Ready](https://img.shields.io/badge/-READY-00FF88?style=flat-square) |
| **🛡️ Anti-Prompt Injection Defense** | Sanitizer filtering untrusted code comments before AI synthesis | ![Ready](https://img.shields.io/badge/-READY-00FF88?style=flat-square) |
| **💻 Standalone Developer CLI** | Fast, scriptable command-line tool for CI/CD pipelines | ![Ready](https://img.shields.io/badge/-READY-00FF88?style=flat-square) |

---

## 📊 Comparison Matrix

How FORGE compares against traditional SAST tools and raw LLM coding assistants:

| Capability | Traditional SAST (SonarQube/Snyk) | Raw LLM Assistants (Copilot/ChatGPT) | ⚡ FORGE AI Verification |
| :--- | :---: | :---: | :---: |
| **Static Anomaly Detection** | ✅ Yes | ⚠️ Unreliable | 🚀 **Deterministic AST Engine** |
| **Generates Reproduction Test** | ❌ No | ⚠️ Hallucinates | 🚀 **Automated & Verified** |
| **Unified Diff Patch Generation** | ❌ No | ⚠️ Risk of Regressions | 🚀 **Synthesized & Sandboxed** |
| **Automated Regression Sandbox** | ❌ No | ❌ No | 🚀 **5-Stage Verification Loop** |
| **Cryptographic Evidence Audit** | ❌ No | ❌ No | 🚀 **SHA-256 Proof Certificates** |
| **Blast Radius Dependency Trace** | ⚠️ Partial | ❌ No | 🚀 **Full Interactive React Flow** |

---

## 💻 Standalone CLI Usage

Scan repositories and execute verification loops right from your command line:

```bash
# 1. Run full multi-vector static scan on any directory or repository
python -m cli.forge_cli scan ./fixtures/demo_repo

# 2. Run deterministic verification loop for finding SEC-402
python -m cli.forge_cli verify SEC-402
```

### CLI Output Preview
```text
  ███████╗ ██████╗ ██████╗  ██████╗ ███████╗
  ██╔════╝██╔═══██╗██╔══██╗██╔════╝ ██╔════╝
  █████╗  ██║   ██║██████╔╝██║  ███╗█████╗  
  ██╔══╝  ██║   ██║██╔══██╗██║   ██║██╔══╝  
  ██║     ╚██████╔╝██║  ██║╚██████╔╝███████╗
  ╚═╝      ╚═════╝ ╚═╝  ╚═╝ ╚═════╝ ╚══════╝
  FORGE Verification CLI v1.0.0

[*] Scanning target repository: ./fixtures/demo_repo ...
[+] Analyzers executed: Security, Secrets, AST, Dependencies, TestGap
[!] Findings detected: 6 total (2 CRITICAL, 2 HIGH, 1 MEDIUM, 1 LOW)
    ├── [CRITICAL] SEC-402: Authentication Bypass Vulnerability (src/auth/middleware.ts:14)
    ├── [CRITICAL] SEC-404: Hardcoded Database Connection String (src/db/queries.ts:4)
    └── [HIGH]     SEC-403: Direct SQL Injection in User Lookup (src/db/queries.ts:19)

[*] Running Autonomous Verification Loop on Finding SEC-402...
  [1/5] DETECT    : AST Anomaly Identified at src/auth/middleware.ts:14
  [2/5] REPRODUCE : Synthesized Jest reproduction test -> FAILED as expected (received 200 OK)
  [3/5] FIX       : Synthesized unified diff patch for verifyToken middleware
  [4/5] TEST      : Applied in sandbox. Re-running test -> PASSED (401 Unauthorized enforced)
  [5/5] VERIFY    : 54/54 regression assertions passed.
  [✓] Cryptographic SHA-256 Proof Certificate: 8f9c2d1b827e4369a0d3f2c5e4b1a8d7
```

---

## ⚡ Quickstart in 30 Seconds

### 1. Clone the Repository
```bash
git clone https://github.com/jithu-s-jayan/Forge-AI-Verification-Platform.git
cd "Forge AI Verification Platform"
```

### 2. Run with Docker Compose (Recommended)
```bash
docker-compose up --build
```
> Access the Next.js Web UI at **http://localhost:3000** and the FastAPI OpenAPI documentation at **http://localhost:8000/docs**.

### 3. Or Run Locally

```bash
# Backend Setup
pip install -r apps/api/requirements.txt
python -m uvicorn apps.api.main:app --reload --port 8000

# Frontend Setup (in a separate terminal)
npm install --prefix apps/web
npm run dev --prefix apps/web
```

---

## 🏛️ Architecture & Monorepo Map

```text
.
├── apps/
│   ├── api/                     # FastAPI Async Backend Application
│   │   ├── models/              # SQLAlchemy Async Models (Users, Repositories, Findings, Evidence)
│   │   ├── routers/             # API Endpoints (auth, findings, verification, dependencies, architecture, reports)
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
├── docs/assets/                 # Visual branding, architecture diagrams & hero assets
└── docker/                      # Multi-service Dockerfiles & Docker Compose setup
```

---

## 🧪 Automated Testing & Quality Checks

FORGE is rigorously tested with automated backend and frontend validation suites:

```bash
# Run backend test suite (Analyzers, API endpoints, Verification loop)
python -m pytest tests/backend -v

# Run Next.js production build & typecheck
npm run build --prefix apps/web
```

---

## 🤝 Contributing

We welcome contributions from the developer & cybersecurity community!
1. Fork the Project (`https://github.com/jithu-s-jayan/Forge-AI-Verification-Platform/fork`)
2. Create your Feature Branch (`git checkout -b feature/AmazingVerificationAnalyzer`)
3. Commit your Changes (`git commit -m 'feat: Add Rust memory leak analyzer'`)
4. Push to the Branch (`git push origin feature/AmazingVerificationAnalyzer`)
5. Open a Pull Request

Please review [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md) before submitting.

---

## 📜 License

Distributed under the **Apache 2.0 License**. See [LICENSE](LICENSE) for more information.

---

<div align="center">

**Built with ❤️ for bulletproof AI software development.**  
If you find FORGE useful, don't forget to **⭐ Star the repository!**

</div>
