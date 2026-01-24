/**
 * Ahrefs API type definitions for keyword research
 */

export interface KeywordData {
  keyword: string;
  searchVolume: number;
  keywordDifficulty: number;
  cpc: number;
  clicksPerSearch: number;
  returnRate: number;
  globalVolume: number;
  trafficPotential: number;
  parent: string | null;
  lastUpdate: string;
}

export interface KeywordMetrics {
  volume: number;
  clicks: number;
  cpc: number;
  difficulty: number;
  position: number;
  url: string | null;
  traffic: number;
  parent: string | null;
  globalVolume: number;
}

export interface KeywordIdea {
  keyword: string;
  volume: number;
  difficulty: number;
  cpc: number;
  parent: string;
  traffic: number;
  position: number | null;
}

export interface KeywordResearchParams {
  keyword: string;
  country?: string;
  limit?: number;
  mode?: 'exact' | 'phrase' | 'broad';
  includeMetrics?: boolean;
}

export interface SearchVolumeParams {
  keywords: string[];
  country?: string;
}

export interface SearchVolumeResult {
  keyword: string;
  volume: number;
  difficulty: number;
  cpc: number;
  globalVolume: number;
}

export interface KeywordOverviewParams {
  keyword: string;
  country?: string;
}

export interface KeywordOverviewResult {
  keyword: string;
  volume: number;
  difficulty: number;
  cpc: number;
  clicks: number;
  clicksPerSearch: number;
  returnRate: number;
  globalVolume: number;
  trafficPotential: number;
  parent: string | null;
  serp: SerpFeature[];
  relatedKeywords: number;
  lastUpdate: string;
}

export interface SerpFeature {
  type: string;
  count: number;
}

export interface KeywordSuggestionsParams {
  keyword: string;
  country?: string;
  limit?: number;
  mode?: 'suggestions' | 'questions' | 'related';
}

export interface KeywordSuggestionsResult {
  suggestions: KeywordIdea[];
  total: number;
  query: string;
}

export interface CompetitorAnalysisParams {
  domain: string;
  limit?: number;
  country?: string;
}

export interface CompetitorKeyword {
  keyword: string;
  position: number;
  volume: number;
  traffic: number;
  difficulty: number;
  cpc: number;
  url: string;
}

export interface CompetitorAnalysisResult {
  domain: string;
  organicKeywords: number;
  organicTraffic: number;
  organicValue: number;
  topKeywords: CompetitorKeyword[];
}

export interface ContentGapParams {
  targetDomain: string;
  competitors: string[];
  limit?: number;
  country?: string;
}

export interface ContentGapKeyword {
  keyword: string;
  volume: number;
  difficulty: number;
  competitorPositions: Record<string, number>;
  targetPosition: number | null;
}

export interface ContentGapResult {
  target: string;
  competitors: string[];
  keywords: ContentGapKeyword[];
  total: number;
}

export interface AhrefsError {
  code: string;
  message: string;
  details?: unknown;
}
