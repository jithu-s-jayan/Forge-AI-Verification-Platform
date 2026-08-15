export type FindingCategory =
  | 'SECURITY'
  | 'QUALITY'
  | 'TESTING'
  | 'DEPENDENCY'
  | 'ARCHITECTURE'
  | 'PERFORMANCE'
  | 'DOCUMENTATION';

export type FindingSeverity = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' | 'INFO';

export type VerificationStatus =
  | 'UNVERIFIED'
  | 'REPRODUCED'
  | 'FIX_PROPOSED'
  | 'TESTING'
  | 'VERIFIED'
  | 'FAILED_VERIFICATION'
  | 'NEEDS_REVIEW'
  | 'FALSE_POSITIVE'
  | 'DISMISSED';

export interface Finding {
  id: string;
  repository_id: string;
  analyzer: string;
  category: FindingCategory;
  severity: FindingSeverity;
  confidence: number;
  title: string;
  description: string;
  file: string;
  line_start: number;
  line_end: number;
  code_snippet?: string;
  cwe_id?: string;
  evidence: Record<string, any>;
  recommendation: string;
  verification_status: VerificationStatus;
  reproduction_test?: string;
  suggested_fix_diff?: string;
  regression_risk?: string;
  blast_radius_nodes?: string[];
  created_at: number;
}

export interface Repository {
  id: string;
  owner_id?: string;
  name: string;
  full_name: string;
  default_branch: string;
  language: string;
  framework: string;
  is_demo: boolean;
  health_score: number;
  security_score: number;
  testing_score: number;
  reliability_score: number;
  created_at: number;
}

export interface VerificationRun {
  id: string;
  repository_id: string;
  branch: string;
  commit_hash: string;
  status: 'QUEUED' | 'RUNNING' | 'COMPLETED' | 'FAILED';
  total_findings: number;
  verified_findings: number;
  reproduced_findings: number;
  failed_findings: number;
  duration_seconds: number;
  is_demo: boolean;
  created_at: number;
}

export interface SystemOverview {
  overall_quality_score: number;
  security_score: number;
  testing_score: number;
  code_quality_score: number;
  reliability_score: number;
  total_repositories: number;
  active_verification_runs: number;
  total_findings_critical: number;
  total_findings_high: number;
  total_findings_medium: number;
  total_findings_low: number;
  verification_success_rate: number;
  last_sync_utc: string;
}

export interface DependencyItem {
  id: string;
  name: string;
  installed_version: string;
  latest_version: string;
  is_direct: boolean;
  has_vulnerability: boolean;
  vulnerability_cve?: string;
  severity: string;
  blast_radius_count: number;
  license: string;
  used_in?: string[];
}

export interface VerificationStepEvent {
  run_id: string;
  step: 'DETECT' | 'REPRODUCE' | 'FIX' | 'TEST' | 'VERIFY' | 'COMPLETE';
  step_index: number;
  progress: number;
  status: 'RUNNING' | 'PASS' | 'FAIL' | 'COMPLETED';
  message: string;
  current_file?: string;
  finding?: Finding;
  evidence?: {
    proof_hash: string;
    passed_assertions: number;
    total_assertions: number;
    test_run_output: string;
  };
}
