/**
 * Core type definitions for SEO skills
 */

export interface SkillConfig {
  apiKey: string;
  apiUrl?: string;
  timeout?: number;
  rateLimit?: number;
  cacheEnabled?: boolean;
  cacheTTL?: number;
}

export interface SkillTool {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  handler: (params: unknown) => Promise<unknown>;
}

export interface Skill {
  name: string;
  version: string;
  description: string;
  provider: string;
  tools: SkillTool[];
  config: SkillConfig;
}

export interface SkillResult<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  timestamp: Date;
  metadata?: Record<string, unknown>;
}
