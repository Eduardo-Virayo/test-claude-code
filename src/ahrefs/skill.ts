/**
 * Ahrefs Keyword Research Skill Definition
 */

import type { Skill, SkillTool } from '../types';
import { config } from '../utils/config';
import * as handlers from './handlers';

const tools: SkillTool[] = [
  {
    name: 'keyword_research',
    description: 'Comprehensive keyword research including overview and keyword ideas. Returns search volume, difficulty, CPC, and related keyword suggestions.',
    inputSchema: {
      type: 'object',
      properties: {
        keyword: {
          type: 'string',
          description: 'The target keyword to research',
        },
        country: {
          type: 'string',
          description: 'Two-letter country code (e.g., "us", "uk", "ca")',
          default: 'us',
        },
        limit: {
          type: 'number',
          description: 'Maximum number of keyword ideas to return',
          default: 100,
        },
        includeMetrics: {
          type: 'boolean',
          description: 'Include detailed metrics for each keyword',
          default: true,
        },
      },
      required: ['keyword'],
    },
    handler: handlers.handleKeywordResearch,
  },
  {
    name: 'search_volume',
    description: 'Get search volume data for multiple keywords. Returns volume, difficulty, and CPC for each keyword.',
    inputSchema: {
      type: 'object',
      properties: {
        keywords: {
          type: 'array',
          items: {
            type: 'string',
          },
          description: 'Array of keywords to get search volume for',
        },
        country: {
          type: 'string',
          description: 'Two-letter country code',
          default: 'us',
        },
      },
      required: ['keywords'],
    },
    handler: handlers.handleSearchVolume,
  },
  {
    name: 'keyword_overview',
    description: 'Get detailed overview for a single keyword including SERP features, traffic potential, and parent topic.',
    inputSchema: {
      type: 'object',
      properties: {
        keyword: {
          type: 'string',
          description: 'The keyword to get an overview for',
        },
        country: {
          type: 'string',
          description: 'Two-letter country code',
          default: 'us',
        },
      },
      required: ['keyword'],
    },
    handler: handlers.handleKeywordOverview,
  },
  {
    name: 'keyword_suggestions',
    description: 'Get keyword suggestions, questions, or related keywords for a seed keyword.',
    inputSchema: {
      type: 'object',
      properties: {
        keyword: {
          type: 'string',
          description: 'The seed keyword to generate suggestions from',
        },
        country: {
          type: 'string',
          description: 'Two-letter country code',
          default: 'us',
        },
        limit: {
          type: 'number',
          description: 'Maximum number of suggestions to return',
          default: 100,
        },
        mode: {
          type: 'string',
          enum: ['suggestions', 'questions', 'related'],
          description: 'Type of keyword suggestions to retrieve',
          default: 'suggestions',
        },
      },
      required: ['keyword'],
    },
    handler: handlers.handleKeywordSuggestions,
  },
  {
    name: 'competitor_analysis',
    description: 'Analyze a competitor domain to find their top-ranking keywords, organic traffic, and keyword opportunities.',
    inputSchema: {
      type: 'object',
      properties: {
        domain: {
          type: 'string',
          description: 'The competitor domain to analyze (e.g., "example.com")',
        },
        limit: {
          type: 'number',
          description: 'Maximum number of top keywords to return',
          default: 50,
        },
        country: {
          type: 'string',
          description: 'Two-letter country code',
          default: 'us',
        },
      },
      required: ['domain'],
    },
    handler: handlers.handleCompetitorAnalysis,
  },
  {
    name: 'content_gap',
    description: 'Find content gap opportunities by comparing your domain against competitors. Identifies keywords your competitors rank for but you don\'t.',
    inputSchema: {
      type: 'object',
      properties: {
        targetDomain: {
          type: 'string',
          description: 'Your domain to analyze',
        },
        competitors: {
          type: 'array',
          items: {
            type: 'string',
          },
          description: 'Array of competitor domains to compare against',
        },
        limit: {
          type: 'number',
          description: 'Maximum number of gap keywords to return',
          default: 100,
        },
        country: {
          type: 'string',
          description: 'Two-letter country code',
          default: 'us',
        },
      },
      required: ['targetDomain', 'competitors'],
    },
    handler: handlers.handleContentGap,
  },
];

export const ahrefsSkill: Skill = {
  name: 'ahrefs-keyword-research',
  version: '1.0.0',
  description: 'Professional keyword research skill powered by Ahrefs for SEO agencies. Provides comprehensive keyword data, competitor analysis, and content gap opportunities.',
  provider: 'ahrefs',
  tools,
  config: {
    apiKey: config.ahrefs.apiKey,
    apiUrl: config.ahrefs.apiUrl,
    timeout: 30000,
    rateLimit: config.rateLimit.requestsPerMinute,
    cacheEnabled: config.cache.enabled,
    cacheTTL: config.cache.ttlSeconds,
  },
};
