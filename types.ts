
export enum InterfaceMode {
  TACTICAL = 'TACTICAL',
  COMMAND = 'COMMAND',
  HOLODECK = 'HOLODECK',
  FORGE = 'FORGE',
  NEXUS = 'NEXUS',
  STEALTH = 'STEALTH'
}

export type ToolStatus = 'IDLE' | 'RUNNING' | 'COMPLETED' | 'ERROR';

export interface TokenMarket {
  priceUsd: number;
  change24h: number;
  marketCap: number;
  sentiment: 'BULLISH' | 'BEARISH' | 'NEUTRAL';
  lastOracleUpdate: string;
}

export interface BountyProgram {
  id: string;
  company: string;
  maxBounty: number;
  minBounty: number;
  avgResponseTime: string;
  difficulty: 'EASY' | 'MEDIUM' | 'HARD' | 'INSANE';
  category: 'WEB' | 'MOBILE' | 'API' | 'INFRA';
  policySummary: string;
  activeScope: string[];
}

export interface Bounty {
  id: string;
  researcher: string;
  amount: string;
  currency: string;
  status: 'PAID' | 'APPROVED' | 'PENDING' | 'REJECTED';
  date: string;
}

export interface Asset {
  id: string;
  name: string;
  ip: string;
  type: 'SERVER' | 'WORKSTATION' | 'GATEWAY' | 'IOT' | 'DOMAIN';
  status: 'ONLINE' | 'OFFLINE' | 'COMPROMISED' | 'AUDITED';
  criticality: 'LOW' | 'MEDIUM' | 'HIGH';
}

export interface Vulnerability {
  id: string;
  target: string;
  type: string;
  certainty: number;
  impact: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  status: 'OPEN' | 'VALIDATING' | 'REMEDIATED';
  timestamp: string;
  description?: string;
  kali_command?: string; 
  remediation?: string;
  bountyValue: number;
}

export interface SystemLog {
  id: string;
  level: 'INFO' | 'WARN' | 'ERROR' | 'THREAT' | 'SUCCESS';
  module: 'RECON' | 'EXPLOIT' | 'SCANNER' | 'AI_ORACLE' | 'NEXUS' | 'SENTINEL' | 'TOKENOMICS' | 'PROPHET';
  message: string;
  timestamp: string;
}

export interface ComplianceScore {
  name: string;
  score: number;
  total: number;
}
