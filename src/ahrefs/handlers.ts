/**
 * Tool handlers for Ahrefs keyword research skill
 */

import { AhrefsClient } from './client';
import { cache } from '../utils/cache';
import { config } from '../utils/config';
import type { SkillResult } from '../types';
import { z } from 'zod';

const client = new AhrefsClient(config.ahrefs.apiKey, config.ahrefs.apiUrl);
const cacheEnabled = config.cache.enabled;
const cacheTTL = config.cache.ttlSeconds * 1000;

// Zod schemas for input validation
const KeywordResearchSchema = z.object({
  keyword: z.string().min(1).max(500),
  country: z.string().optional().default('us'),
  limit: z.number().optional().default(100),
  includeMetrics: z.boolean().optional().default(true),
});

const SearchVolumeSchema = z.object({
  keywords: z.array(z.string()).min(1).max(1000),
  country: z.string().optional().default('us'),
});

const KeywordOverviewSchema = z.object({
  keyword: z.string().min(1).max(500),
  country: z.string().optional().default('us'),
});

const KeywordSuggestionsSchema = z.object({
  keyword: z.string().min(1).max(500),
  country: z.string().optional().default('us'),
  limit: z.number().optional().default(100),
  mode: z.enum(['suggestions', 'questions', 'related']).optional().default('suggestions'),
});

const CompetitorAnalysisSchema = z.object({
  domain: z.string().min(1).max(500),
  limit: z.number().optional().default(50),
  country: z.string().optional().default('us'),
});

const ContentGapSchema = z.object({
  targetDomain: z.string().min(1).max(500),
  competitors: z.array(z.string()).min(1).max(10),
  limit: z.number().optional().default(100),
  country: z.string().optional().default('us'),
});

/**
 * Comprehensive keyword research handler
 */
export async function handleKeywordResearch(params: unknown): Promise<SkillResult> {
  try {
    const validated = KeywordResearchSchema.parse(params);
    const cacheKey = cache.generateKey('keyword-research', validated);

    if (cacheEnabled && cache.has(cacheKey)) {
      const cachedData = cache.get(cacheKey);
      return {
        success: true,
        data: cachedData,
        timestamp: new Date(),
        metadata: { cached: true },
      };
    }

    const [overview, suggestions] = await Promise.all([
      client.getKeywordOverview({
        keyword: validated.keyword,
        country: validated.country,
      }),
      client.getKeywordIdeas(validated.keyword, validated.country, validated.limit),
    ]);

    const result = {
      keyword: validated.keyword,
      country: validated.country,
      overview,
      ideas: suggestions.suggestions,
      totalIdeas: suggestions.total,
    };

    if (cacheEnabled) {
      cache.set(cacheKey, result, cacheTTL);
    }

    return {
      success: true,
      data: result,
      timestamp: new Date(),
      metadata: { cached: false },
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred',
      timestamp: new Date(),
    };
  }
}

/**
 * Get search volume for multiple keywords
 */
export async function handleSearchVolume(params: unknown): Promise<SkillResult> {
  try {
    const validated = SearchVolumeSchema.parse(params);
    const cacheKey = cache.generateKey('search-volume', validated);

    if (cacheEnabled && cache.has(cacheKey)) {
      const cachedData = cache.get(cacheKey);
      return {
        success: true,
        data: cachedData,
        timestamp: new Date(),
        metadata: { cached: true },
      };
    }

    const volumeData = await client.getSearchVolume({
      keywords: validated.keywords,
      country: validated.country,
    });

    if (cacheEnabled) {
      cache.set(cacheKey, volumeData, cacheTTL);
    }

    return {
      success: true,
      data: volumeData,
      timestamp: new Date(),
      metadata: { cached: false },
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred',
      timestamp: new Date(),
    };
  }
}

/**
 * Get keyword overview with detailed metrics
 */
export async function handleKeywordOverview(params: unknown): Promise<SkillResult> {
  try {
    const validated = KeywordOverviewSchema.parse(params);
    const cacheKey = cache.generateKey('keyword-overview', validated);

    if (cacheEnabled && cache.has(cacheKey)) {
      const cachedData = cache.get(cacheKey);
      return {
        success: true,
        data: cachedData,
        timestamp: new Date(),
        metadata: { cached: true },
      };
    }

    const overview = await client.getKeywordOverview({
      keyword: validated.keyword,
      country: validated.country,
    });

    if (cacheEnabled) {
      cache.set(cacheKey, overview, cacheTTL);
    }

    return {
      success: true,
      data: overview,
      timestamp: new Date(),
      metadata: { cached: false },
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred',
      timestamp: new Date(),
    };
  }
}

/**
 * Get keyword suggestions
 */
export async function handleKeywordSuggestions(params: unknown): Promise<SkillResult> {
  try {
    const validated = KeywordSuggestionsSchema.parse(params);
    const cacheKey = cache.generateKey('keyword-suggestions', validated);

    if (cacheEnabled && cache.has(cacheKey)) {
      const cachedData = cache.get(cacheKey);
      return {
        success: true,
        data: cachedData,
        timestamp: new Date(),
        metadata: { cached: true },
      };
    }

    const suggestions = await client.getKeywordSuggestions({
      keyword: validated.keyword,
      country: validated.country,
      limit: validated.limit,
      mode: validated.mode,
    });

    if (cacheEnabled) {
      cache.set(cacheKey, suggestions, cacheTTL);
    }

    return {
      success: true,
      data: suggestions,
      timestamp: new Date(),
      metadata: { cached: false },
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred',
      timestamp: new Date(),
    };
  }
}

/**
 * Analyze competitor keywords
 */
export async function handleCompetitorAnalysis(params: unknown): Promise<SkillResult> {
  try {
    const validated = CompetitorAnalysisSchema.parse(params);
    const cacheKey = cache.generateKey('competitor-analysis', validated);

    if (cacheEnabled && cache.has(cacheKey)) {
      const cachedData = cache.get(cacheKey);
      return {
        success: true,
        data: cachedData,
        timestamp: new Date(),
        metadata: { cached: true },
      };
    }

    const analysis = await client.analyzeCompetitor({
      domain: validated.domain,
      limit: validated.limit,
      country: validated.country,
    });

    if (cacheEnabled) {
      cache.set(cacheKey, analysis, cacheTTL);
    }

    return {
      success: true,
      data: analysis,
      timestamp: new Date(),
      metadata: { cached: false },
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred',
      timestamp: new Date(),
    };
  }
}

/**
 * Find content gap opportunities
 */
export async function handleContentGap(params: unknown): Promise<SkillResult> {
  try {
    const validated = ContentGapSchema.parse(params);
    const cacheKey = cache.generateKey('content-gap', validated);

    if (cacheEnabled && cache.has(cacheKey)) {
      const cachedData = cache.get(cacheKey);
      return {
        success: true,
        data: cachedData,
        timestamp: new Date(),
        metadata: { cached: true },
      };
    }

    const gap = await client.findContentGap({
      targetDomain: validated.targetDomain,
      competitors: validated.competitors,
      limit: validated.limit,
      country: validated.country,
    });

    if (cacheEnabled) {
      cache.set(cacheKey, gap, cacheTTL);
    }

    return {
      success: true,
      data: gap,
      timestamp: new Date(),
      metadata: { cached: false },
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred',
      timestamp: new Date(),
    };
  }
}
