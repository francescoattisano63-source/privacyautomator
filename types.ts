
export enum ComplianceType {
  GDPR = 'GDPR',
  CCPA = 'CCPA',
  LGPD = 'LGPD',
  AI_ACT = 'AI Act'
}

export enum RiskLevel {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High',
  CRITICAL = 'Critical'
}

export interface ScanResult {
  id: string;
  date: string;
  fileName: string;
  score: number;
  risksFound: number;
  findings: Finding[];
}

export interface Finding {
  category: string;
  severity: RiskLevel;
  description: string;
  recommendation: string;
}

export interface User {
  email: string;
  isPro: boolean;
  name?: string;
}

export interface Automation {
  id: string;
  name: string;
  trigger: string;
  action: string;
  active: boolean;
}
