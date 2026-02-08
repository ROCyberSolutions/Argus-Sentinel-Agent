
import { Vulnerability, SystemLog, ComplianceScore, Bounty, Asset } from './types';

// ZERO SIMULATION: Start with empty arrays. 
// Data is populated ONLY via live AI Recon.

export const INITIAL_ASSETS: Asset[] = [];

export const INITIAL_VULNERABILITIES: Vulnerability[] = [];

export const BOUNTIES: Bounty[] = [];

export const INITIAL_LOGS: SystemLog[] = [
  { id: 'LOG-INIT', level: 'INFO', module: 'SENTINEL', message: 'OSINT Engine initialized. Waiting for target...', timestamp: new Date().toISOString() },
];

// Compliance frameworks remain static as they are reference standards, not data.
export const COMPLIANCE_DATA: ComplianceScore[] = [
  { name: 'OWASP Top 10', score: 0, total: 100 },
  { name: 'CWE Top 25', score: 0, total: 100 },
  { name: 'MITRE ATT&CK', score: 0, total: 100 },
];
