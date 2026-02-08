
import { GoogleGenAI, Type } from "@google/genai";
import { TokenMarket, BountyProgram, Asset } from "../types";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

export interface DetailedKaliRecon {
  vulnerabilities: {
    type: string;
    impact: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
    description: string;
    cve?: string;
    kali_command: string; 
    remediation: string;
    potentialBounty: number;
  }[];
  intel: {
    dorking: { query: string; finding: string }[];
    leaks: { source: string; details: string; date: string }[];
    censys_data: { port: number; service: string; software: string }[];
    ssl_info?: { issuer: string; expiry: string; strength: string };
  };
  subdomains: string[];
  technologies: { name: string; version?: string }[];
  risk_score: number;
  sources: { uri: string; title: string }[];
}

export const fetchTokenData = async (): Promise<TokenMarket> => {
  // Real market data fetch via AI Grounding
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: "Get current price of Ethereum (ETH) in USD, 24h change, and market cap. Return JSON.",
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            priceUsd: { type: Type.NUMBER },
            change24h: { type: Type.NUMBER },
            marketCap: { type: Type.NUMBER },
            sentiment: { type: Type.STRING },
          }
        }
      }
    });
    const data = JSON.parse(response.text || "{}");
    return {
      priceUsd: data.priceUsd || 0,
      change24h: data.change24h || 0,
      marketCap: data.marketCap || 0,
      sentiment: data.change24h > 0 ? 'BULLISH' : 'BEARISH',
      lastOracleUpdate: new Date().toISOString()
    };
  } catch (e) {
    return { priceUsd: 0, change24h: 0, marketCap: 0, sentiment: 'NEUTRAL', lastOracleUpdate: new Date().toISOString() };
  }
};

export const executeKaliRecon = async (target: string): Promise<DetailedKaliRecon> => {
  const ai = getAI();
  
  // REAL OSINT PROMPT
  const prompt = `
    Perform a real-world OSINT reconnaissance on domain: "${target}".
    
    1. FIND REAL SUBDOMAINS: Search for public subdomains (e.g., api., dev., corp.).
    2. IDENTIFY TECH STACK: Search for headers, frameworks, CMS, or server info publically known for this domain.
    3. MAP CVEs: Based *only* on the identified tech stack, list *actual* relevant CVEs or attack vectors (e.g., if WordPress found, list WP Scan commands).
    4. KALI COMMANDS: Provide *syntactically correct* Kali Linux commands (nmap, nikto, sqlmap, subfinder) tailored specifically to this target.
    5. GOOGLE DORKS: Generate 3 valid Google Dorks to find sensitive files for this specific domain.
    
    RETURN RAW DATA found via Google Search. DO NOT HALLUCINATE assets.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: prompt,
    config: {
      tools: [{ googleSearch: {} }],
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          vulnerabilities: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                type: { type: Type.STRING },
                impact: { type: Type.STRING },
                description: { type: Type.STRING },
                cve: { type: Type.STRING },
                kali_command: { type: Type.STRING },
                remediation: { type: Type.STRING },
                potentialBounty: { type: Type.NUMBER }
              }
            }
          },
          intel: {
            type: Type.OBJECT,
            properties: {
              dorking: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { query: { type: Type.STRING }, finding: { type: Type.STRING } } } },
              leaks: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { source: { type: Type.STRING }, details: { type: Type.STRING }, date: { type: Type.STRING } } } },
              censys_data: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { port: { type: Type.NUMBER }, service: { type: Type.STRING }, software: { type: Type.STRING } } } }
            }
          },
          subdomains: { type: Type.ARRAY, items: { type: Type.STRING } },
          technologies: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { name: { type: Type.STRING }, version: { type: Type.STRING } } } },
          risk_score: { type: Type.NUMBER }
        }
      }
    }
  });

  const result = JSON.parse(response.text || "{}");
  const grounding = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
  result.sources = grounding.filter((c: any) => c.web).map((c: any) => ({ uri: c.web.uri, title: c.web.title }));
  return result;
};

export const generateDynamicAssets = async (target: string, technologies: any[], subdomains: string[]): Promise<Asset[]> => {
  // This maps the REAL findings from the previous step into the visual Topology
  const ai = getAI();
  
  // Use found subdomains to create assets
  if (subdomains && subdomains.length > 0) {
    return subdomains.slice(0, 10).map((sub, idx) => ({
      id: `ASSET-${idx}`,
      name: sub,
      ip: 'RESOLVING...',
      type: sub.includes('api') ? 'GATEWAY' : 'SERVER',
      status: 'ONLINE',
      criticality: sub.includes('admin') || sub.includes('internal') ? 'HIGH' : 'MEDIUM'
    }));
  }

  // Fallback if no subdomains found (rare with Search Grounding)
  return [
    { id: 'MAIN-01', name: target, ip: 'PUBLIC_IP', type: 'SERVER', status: 'ONLINE', criticality: 'HIGH' }
  ];
};

export const fetchGlobalThreats = async (): Promise<string> => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: "Search for the latest 3 critical cybersecurity exploits or CVEs released in the last 48 hours. Provide a very short 1-line ticker summary for each.",
    config: { tools: [{ googleSearch: {} }] }
  });
  return response.text || "NO_RECENT_THREATS_FOUND";
};

export const fetchRealBounties = async (): Promise<BountyProgram[]> => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: "Search HackerOne and Bugcrowd for ACTIVE bug bounty programs with high payouts. Return 6 top programs as JSON.",
    config: {
      tools: [{ googleSearch: {} }],
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            company: { type: Type.STRING },
            maxBounty: { type: Type.NUMBER },
            minBounty: { type: Type.NUMBER },
            category: { type: Type.STRING },
            policySummary: { type: Type.STRING },
            activeScope: { type: Type.ARRAY, items: { type: Type.STRING } },
            difficulty: { type: Type.STRING },
            avgResponseTime: { type: Type.STRING }
          }
        }
      }
    }
  });
  return JSON.parse(response.text || "[]");
};

export const generateRealAttackPath = async (ctx: string): Promise<string> => {
  const ai = getAI();
  const res = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `Based on this vulnerability context: "${ctx}", generate a detailed, step-by-step Kali Linux proof-of-concept execution plan. Include tool syntax.`,
    config: { tools: [{ googleSearch: {} }] }
  });
  return res.text || "SYNTHESIS_ERROR";
};

export const generateRemediationStrategy = async (ctx: string): Promise<string> => {
  const ai = getAI();
  const res = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `Provide a technical remediation strategy for: "${ctx}". Include configuration changes or code patches.`,
    config: { tools: [{ googleSearch: {} }] }
  });
  return res.text || "REMEDIATION_ERROR";
};
