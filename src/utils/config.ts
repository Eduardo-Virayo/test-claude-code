/**
 * Configuration management
 */

import * as dotenv from 'dotenv';

dotenv.config();

export interface Config {
  ahrefs: {
    apiKey: string;
    apiUrl: string;
  };
  mcp: {
    serverPort: number;
    serverHost: string;
  };
  cache: {
    ttlSeconds: number;
    enabled: boolean;
  };
  rateLimit: {
    requestsPerMinute: number;
  };
}

export function loadConfig(): Config {
  const apiKey = process.env.AHREFS_API_KEY;
  if (!apiKey) {
    throw new Error('AHREFS_API_KEY environment variable is required');
  }

  return {
    ahrefs: {
      apiKey,
      apiUrl: process.env.AHREFS_API_URL || 'https://api.ahrefs.com/v3',
    },
    mcp: {
      serverPort: parseInt(process.env.MCP_SERVER_PORT || '3000', 10),
      serverHost: process.env.MCP_SERVER_HOST || 'localhost',
    },
    cache: {
      ttlSeconds: parseInt(process.env.CACHE_TTL_SECONDS || '3600', 10),
      enabled: process.env.CACHE_ENABLED !== 'false',
    },
    rateLimit: {
      requestsPerMinute: parseInt(process.env.RATE_LIMIT_REQUESTS_PER_MINUTE || '60', 10),
    },
  };
}

export const config = loadConfig();
