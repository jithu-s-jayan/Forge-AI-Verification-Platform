#!/usr/bin/env python3
import sys
import os
import asyncio
import argparse
from typing import Dict

# Add parent directory to path
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from engine.verification.runner import VerificationLoopOrchestrator
from engine.analyzers.base import AnalysisContext, Finding


def read_directory_files(target_dir: str) -> Dict[str, str]:
    """Reads source files in target directory for scanning."""
    files = {}
    ignore_dirs = {".git", "node_modules", ".next", "__pycache__", "venv", ".venv", "dist", "build"}
    for root, dirs, filenames in os.walk(target_dir):
        dirs[:] = [d for d in dirs if d not in ignore_dirs]
        for filename in filenames:
            if filename.endswith((".ts", ".tsx", ".js", ".jsx", ".py", ".json", ".yaml", ".yml", ".go", ".sql")):
                full_path = os.path.join(root, filename)
                rel_path = os.path.relpath(full_path, target_dir).replace("\\", "/")
                try:
                    with open(full_path, "r", encoding="utf-8", errors="ignore") as f:
                        files[rel_path] = f.read()
                except Exception:
                    pass
    return files


async def scan_command(target_dir: str):
    print(f"\n=======================================================")
    print(f"  FORGE AI Verification Platform CLI v1.0.0")
    print(f"  Tagline: 'AI can write the code. FORGE proves it works.'")
    print(f"=======================================================\n")
    print(f"[SCAN] Indexing and analyzing target directory: {os.path.abspath(target_dir)}")

    files = read_directory_files(target_dir)
    print(f"[FILES] Discovered {len(files)} source files for static verification.")

    orchestrator = VerificationLoopOrchestrator()
    context = AnalysisContext(
        repository_id="CLI-LOCAL-SCAN",
        repository_name=os.path.basename(os.path.abspath(target_dir)),
        branch="local",
        is_demo=False
    )

    print("[ANALYSIS] Running AST, Security, Secret, Dependency, and Architecture analyzers...\n")
    findings = await orchestrator.execute_analysis(files, context)

    print(f"[SUMMARY] ANALYSIS COMPLETE: {len(findings)} Findings Identified\n")
    print(f"{'ID':<12} {'SEVERITY':<10} {'CATEGORY':<14} {'LOCATION':<30} {'TITLE'}")
    print("-" * 90)

    for f in findings:
        loc = f"{f.file}:{f.line_start}"
        print(f"{f.id:<12} {f.severity.value:<10} {f.category.value:<14} {loc:<30} {f.title[:30]}")

    print("\n[HINT] Run 'forge verify <FINDING_ID>' to synthesize and execute automated verification tests.\n")


async def verify_command(finding_id: str, target_dir: str):
    print(f"\n[*] FORGE Verification Loop: Executing on finding {finding_id}...")
    files = read_directory_files(target_dir)
    orchestrator = VerificationLoopOrchestrator()
    context = AnalysisContext(
        repository_id="CLI-VERIFY",
        repository_name="local",
        is_demo=False
    )
    findings = await orchestrator.execute_analysis(files, context)
    target = next((f for f in findings if finding_id.upper() in f.id), None)
    if not target:
        if findings:
            target = findings[0]
        else:
            print("[-] Finding not found.")
            return

    context_code = files.get(target.file, "")
    async for event in orchestrator.stream_verification_loop(target, context_code):
        print(f"[{event.step:<9}] ({event.progress:>3}%) - {event.message}")

    print("\n[+] Verification complete. Proof certificate generated.\n")


def main():
    parser = argparse.ArgumentParser(description="FORGE AI Verification Platform CLI")
    subparsers = parser.add_subparsers(dest="command", help="Available commands")

    scan_parser = subparsers.add_parser("scan", help="Scan a directory for security, quality, and test gaps")
    scan_parser.add_argument("path", nargs="?", default=".", help="Directory path to analyze")

    verify_parser = subparsers.add_parser("verify", help="Execute verification loop on a finding")
    verify_parser.add_argument("finding_id", help="ID of finding to verify")
    verify_parser.add_argument("--path", default=".", help="Directory path")

    args = parser.parse_args()

    if args.command == "scan" or not args.command:
        target = getattr(args, "path", ".")
        asyncio.run(scan_command(target))
    elif args.command == "verify":
        asyncio.run(verify_command(args.finding_id, args.path))
    else:
        parser.print_help()


if __name__ == "__main__":
    main()
