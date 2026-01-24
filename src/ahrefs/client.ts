/**
 * Ahrefs API Client
 */

import axios, { AxiosInstance, AxiosError } from 'axios';
import type {
  KeywordOverviewParams,
  KeywordOverviewResult,
  SearchVolumeParams,
  SearchVolumeResult,
  KeywordSuggestionsParams,
  KeywordSuggestionsResult,
  CompetitorAnalysisParams,
  CompetitorAnalysisResult,
  ContentGapParams,
  ContentGapResult,
  AhrefsError,
} from '../types';

export class AhrefsClient {
  private client: AxiosInstance;
  private apiKey: string;
  private baseURL: string;

  constructor(apiKey: string, baseURL: string = 'https://api.ahrefs.com/v3') {
    this.apiKey = apiKey;
    this.baseURL = baseURL;

    this.client = axios.create({
      baseURL: this.baseURL,
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json',
      },
      timeout: 30000,
    });

    this.client.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        throw this.handleError(error);
      }
    );
  }

  private handleError(error: AxiosError): AhrefsError {
    if (error.response) {
      const data = error.response.data as { error?: string; message?: string };
      return {
        code: `HTTP_${error.response.status}`,
        message: data.error || data.message || 'Ahrefs API error',
        details: error.response.data,
      };
    }

    if (error.request) {
      return {
        code: 'NO_RESPONSE',
        message: 'No response from Ahrefs API',
        details: error.message,
      };
    }

    return {
      code: 'REQUEST_ERROR',
      message: error.message || 'Failed to make request to Ahrefs API',
      details: error,
    };
  }

  async getKeywordOverview(params: KeywordOverviewParams): Promise<KeywordOverviewResult> {
    const { keyword, country = 'us' } = params;

    const response = await this.client.get('/keywords/overview', {
      params: {
        keyword,
        country,
      },
    });

    return response.data;
  }

  async getSearchVolume(params: SearchVolumeParams): Promise<SearchVolumeResult[]> {
    const { keywords, country = 'us' } = params;

    const response = await this.client.post('/keywords/search-volume', {
      keywords,
      country,
    });

    return response.data;
  }

  async getKeywordSuggestions(params: KeywordSuggestionsParams): Promise<KeywordSuggestionsResult> {
    const { keyword, country = 'us', limit = 100, mode = 'suggestions' } = params;

    const response = await this.client.get('/keywords/suggestions', {
      params: {
        keyword,
        country,
        limit,
        mode,
      },
    });

    return {
      suggestions: response.data.keywords || [],
      total: response.data.total || 0,
      query: keyword,
    };
  }

  async analyzeCompetitor(params: CompetitorAnalysisParams): Promise<CompetitorAnalysisResult> {
    const { domain, limit = 50, country = 'us' } = params;

    const response = await this.client.get('/site-explorer/organic-keywords', {
      params: {
        target: domain,
        limit,
        country,
        mode: 'domain',
      },
    });

    return {
      domain,
      organicKeywords: response.data.metrics?.organic_keywords || 0,
      organicTraffic: response.data.metrics?.organic_traffic || 0,
      organicValue: response.data.metrics?.organic_value || 0,
      topKeywords: response.data.keywords || [],
    };
  }

  async findContentGap(params: ContentGapParams): Promise<ContentGapResult> {
    const { targetDomain, competitors, limit = 100, country = 'us' } = params;

    const response = await this.client.post('/keywords/content-gap', {
      target: targetDomain,
      competitors,
      limit,
      country,
      mode: 'domain',
    });

    return {
      target: targetDomain,
      competitors,
      keywords: response.data.keywords || [],
      total: response.data.total || 0,
    };
  }

  async getKeywordIdeas(keyword: string, country: string = 'us', limit: number = 100): Promise<KeywordSuggestionsResult> {
    const [suggestions, questions, related] = await Promise.all([
      this.getKeywordSuggestions({ keyword, country, limit: Math.floor(limit / 3), mode: 'suggestions' }),
      this.getKeywordSuggestions({ keyword, country, limit: Math.floor(limit / 3), mode: 'questions' }),
      this.getKeywordSuggestions({ keyword, country, limit: Math.floor(limit / 3), mode: 'related' }),
    ]);

    return {
      suggestions: [
        ...suggestions.suggestions,
        ...questions.suggestions,
        ...related.suggestions,
      ],
      total: suggestions.total + questions.total + related.total,
      query: keyword,
    };
  }
}
