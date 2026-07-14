export type VerdictType = 'VERIFIED FACT' | 'PARTIALLY TRUE' | 'FABRICATED';

export interface BiasAnalysisItem {
  id: string;
  phrase: string;
  type: 'Logical Fallacy' | 'Emotional Manipulation' | 'Biased Language' | 'Sensationalism' | 'Unverified Claim';
  explanation: string;
  severity: 'high' | 'medium' | 'low';
}

export interface VerifiedFactItem {
  id: string;
  fact: string;
  source: string;
  date: string;
  context?: string;
}

export interface CitationItem {
  id: string;
  sourceName: string;
  wireCode: string;
  reliabilityScore: number; // 0-100
  excerpt: string;
  url: string;
}

export interface AnalysisResult {
  id: string;
  timestamp: string;
  queryType: 'URL' | 'TEXT';
  inputQuery: string;
  headline: string;
  score: number; // 0 to 100 (Authenticity / Truth Score)
  verdict: VerdictType;
  bias_analysis: BiasAnalysisItem[];
  verified_facts: VerifiedFactItem[];
  citations: CitationItem[];
  aiNotes: string;
  category: string;
}

export interface SampleClaim {
  id: string;
  title: string;
  category: string;
  type: 'URL' | 'TEXT';
  query: string;
  preview: string;
}
