# Ahrefs Keyword Research Skill - Complete Documentation

## Overview

This skill provides comprehensive keyword research capabilities for SEO agencies using the Ahrefs API. It's designed to integrate seamlessly with Claude AI through the Model Context Protocol (MCP).

## Architecture

### Components

1. **Ahrefs API Client** (`src/ahrefs/client.ts`)
   - Handles all communication with Ahrefs API
   - Implements error handling and retries
   - Provides type-safe methods for each endpoint

2. **Tool Handlers** (`src/ahrefs/handlers.ts`)
   - Implements business logic for each tool
   - Performs input validation using Zod
   - Manages caching layer
   - Returns standardized SkillResult objects

3. **MCP Server** (`src/mcp/server.ts`)
   - Implements Model Context Protocol
   - Exposes tools to Claude AI
   - Handles tool discovery and execution

4. **Cache Layer** (`src/utils/cache.ts`)
   - In-memory caching with TTL
   - Automatic cleanup of expired entries
   - Configurable per-query caching

5. **Configuration** (`src/utils/config.ts`)
   - Environment variable management
   - Type-safe configuration
   - Validation on startup

## Tool Reference

### 1. keyword_research

**Purpose**: Comprehensive keyword research for a target keyword

**Use Cases**:
- Initial keyword discovery for new projects
- Finding related keywords and variations
- Understanding search intent and keyword metrics

**Input Parameters**:
```typescript
{
  keyword: string;          // Target keyword (required)
  country?: string;         // Country code, default: "us"
  limit?: number;           // Max keyword ideas, default: 100
  includeMetrics?: boolean; // Include detailed metrics, default: true
}
```

**Output**:
```typescript
{
  keyword: string;
  country: string;
  overview: {
    volume: number;
    difficulty: number;
    cpc: number;
    clicks: number;
    trafficPotential: number;
    // ... more metrics
  };
  ideas: Array<{
    keyword: string;
    volume: number;
    difficulty: number;
    cpc: number;
    // ... more fields
  }>;
  totalIdeas: number;
}
```

**Example Conversation with Claude**:
```
User: "I need to research keywords for a client in the digital marketing space.
       Their main service is 'content marketing services'."

Claude: [Uses keyword_research tool]
        "I found 847 keyword ideas related to 'content marketing services'.
         Here are the top opportunities:

         1. 'content marketing services' - 2,400 volume, 35 difficulty
         2. 'content marketing agency' - 3,600 volume, 42 difficulty
         3. 'b2b content marketing' - 1,900 volume, 38 difficulty
         ..."
```

### 2. search_volume

**Purpose**: Get search volume and metrics for multiple keywords at once

**Use Cases**:
- Validating keyword lists
- Prioritizing keywords by volume
- Checking metrics for existing content

**Input Parameters**:
```typescript
{
  keywords: string[];  // Array of keywords (required, max 1000)
  country?: string;    // Country code, default: "us"
}
```

**Output**:
```typescript
Array<{
  keyword: string;
  volume: number;
  difficulty: number;
  cpc: number;
  globalVolume: number;
}>
```

**Example Conversation**:
```
User: "Check the search volume for these keywords:
       'seo tools', 'keyword research', 'backlink checker'"

Claude: [Uses search_volume tool]
        "Here are the metrics for your keywords:

         - 'seo tools': 49,500 monthly searches, 67 difficulty, $12.50 CPC
         - 'keyword research': 33,100 monthly searches, 58 difficulty, $8.75 CPC
         - 'backlink checker': 27,100 monthly searches, 61 difficulty, $11.20 CPC"
```

### 3. keyword_overview

**Purpose**: Get detailed overview and SERP analysis for a single keyword

**Use Cases**:
- Deep dive into specific keywords
- Understanding SERP features
- Traffic potential estimation

**Input Parameters**:
```typescript
{
  keyword: string;   // Target keyword (required)
  country?: string;  // Country code, default: "us"
}
```

**Output**:
```typescript
{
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
  serp: Array<{
    type: string;
    count: number;
  }>;
  relatedKeywords: number;
  lastUpdate: string;
}
```

### 4. keyword_suggestions

**Purpose**: Generate keyword suggestions, questions, or related keywords

**Use Cases**:
- Content ideation
- Finding question keywords for FAQ pages
- Discovering related topics

**Input Parameters**:
```typescript
{
  keyword: string;              // Seed keyword (required)
  country?: string;             // Country code, default: "us"
  limit?: number;               // Max suggestions, default: 100
  mode?: 'suggestions' | 'questions' | 'related';  // default: 'suggestions'
}
```

**Modes**:
- `suggestions`: Related keyword variations
- `questions`: Question-based keywords (what, how, why, etc.)
- `related`: Semantically related keywords

**Example for Content Strategy**:
```
User: "I need blog topic ideas related to 'email marketing'"

Claude: [Uses keyword_suggestions with mode='questions']
        "Here are 30 question-based keywords perfect for blog posts:

         - 'how to improve email marketing' (1,200 volume)
         - 'what is email marketing automation' (890 volume)
         - 'why is email marketing important' (720 volume)
         - 'how to create email marketing campaign' (1,100 volume)
         ..."
```

### 5. competitor_analysis

**Purpose**: Analyze a competitor's organic keyword rankings and traffic

**Use Cases**:
- Competitive intelligence
- Finding competitor's best keywords
- Estimating competitor traffic

**Input Parameters**:
```typescript
{
  domain: string;    // Competitor domain (required)
  limit?: number;    // Max keywords to return, default: 50
  country?: string;  // Country code, default: "us"
}
```

**Output**:
```typescript
{
  domain: string;
  organicKeywords: number;
  organicTraffic: number;
  organicValue: number;
  topKeywords: Array<{
    keyword: string;
    position: number;
    volume: number;
    traffic: number;
    difficulty: number;
    cpc: number;
    url: string;
  }>;
}
```

**Example Workflow**:
```
User: "Analyze what keywords ahrefs.com ranks for"

Claude: [Uses competitor_analysis]
        "ahrefs.com has strong organic presence:

         - Total organic keywords: 478,392
         - Monthly organic traffic: 2.1M visits
         - Estimated traffic value: $5.2M/month

         Top ranking keywords:
         1. 'backlink checker' - Position 1 - 27,100 volume - 18,900 monthly traffic
         2. 'seo tools' - Position 2 - 49,500 volume - 12,400 monthly traffic
         ..."
```

### 6. content_gap

**Purpose**: Find keywords competitors rank for but you don't

**Use Cases**:
- Identifying quick win opportunities
- Content gap analysis
- Strategic content planning

**Input Parameters**:
```typescript
{
  targetDomain: string;      // Your domain (required)
  competitors: string[];     // Competitor domains (required, max 10)
  limit?: number;            // Max gap keywords, default: 100
  country?: string;          // Country code, default: "us"
}
```

**Output**:
```typescript
{
  target: string;
  competitors: string[];
  keywords: Array<{
    keyword: string;
    volume: number;
    difficulty: number;
    competitorPositions: Record<string, number>;
    targetPosition: number | null;
  }>;
  total: number;
}
```

## SEO Agency Workflows

### Workflow 1: New Client Onboarding

```
1. Initial Research
   → Use keyword_research with client's main product/service
   → Get overview and 100+ keyword ideas

2. Competitor Analysis
   → Use competitor_analysis for top 3-5 competitors
   → Identify their traffic sources and top keywords

3. Content Gap
   → Use content_gap to find quick wins
   → Prioritize keywords where competitors rank but client doesn't

4. Content Strategy
   → Use keyword_suggestions with mode='questions'
   → Create content calendar based on question keywords
```

### Workflow 2: Monthly Keyword Monitoring

```
1. Track Performance
   → Use search_volume to check current target keywords
   → Monitor volume and difficulty trends

2. Competitor Tracking
   → Use competitor_analysis monthly for key competitors
   → Watch for new keywords they're targeting

3. New Opportunities
   → Use keyword_research for trending topics
   → Expand keyword portfolio
```

### Workflow 3: Content Creation

```
1. Topic Selection
   → Use keyword_suggestions with mode='questions'
   → Find question keywords with good volume

2. Related Topics
   → Use keyword_suggestions with mode='related'
   → Identify related concepts to cover

3. Optimization
   → Use keyword_overview for primary keyword
   → Understand SERP features and optimize accordingly
```

## Best Practices

### Caching Strategy

- Default cache TTL: 1 hour
- Keyword metrics change slowly, safe to cache
- Disable caching during active research sessions if needed
- Cache automatically cleans up every 5 minutes

### Rate Limiting

- Default: 60 requests per minute
- Ahrefs API has its own rate limits
- Batch operations where possible (e.g., search_volume for multiple keywords)

### Error Handling

All tools return a standardized result format:
```typescript
{
  success: boolean;
  data?: any;           // Present if success=true
  error?: string;       // Present if success=false
  timestamp: Date;
  metadata?: {
    cached: boolean;
  };
}
```

### Input Validation

- All inputs validated with Zod schemas
- Clear error messages for invalid inputs
- Type safety throughout the stack

## Integration Examples

### With Claude Desktop

1. Add configuration to `claude_desktop_config.json`
2. Restart Claude Desktop
3. The skill tools will appear in Claude's tool list
4. Use natural language to invoke tools

### Programmatic Usage

```typescript
import { handleKeywordResearch } from './src/ahrefs/handlers';

const result = await handleKeywordResearch({
  keyword: 'seo tools',
  country: 'us',
  limit: 50,
});

if (result.success) {
  console.log(result.data);
}
```

## Troubleshooting

### Common Issues

**1. "AHREFS_API_KEY environment variable is required"**
- Ensure .env file exists with AHREFS_API_KEY
- Check .env is in project root
- Verify API key is valid

**2. Tools not appearing in Claude**
- Restart Claude Desktop after config changes
- Check MCP server is running
- Verify config file syntax (valid JSON)

**3. API Errors**
- Check API key permissions
- Verify rate limits not exceeded
- Check Ahrefs API status

**4. Caching Issues**
- Clear cache by restarting MCP server
- Disable cache temporarily: CACHE_ENABLED=false
- Check cache TTL settings

## Performance Optimization

### Recommendations

1. **Use Batch Operations**
   - Use `search_volume` for multiple keywords instead of multiple `keyword_overview` calls

2. **Leverage Caching**
   - Keep cache enabled for production
   - Set appropriate TTL based on use case

3. **Optimize Limits**
   - Request only needed data
   - Use lower limits for exploratory research
   - Increase limits for comprehensive analysis

4. **Parallel Requests**
   - Multiple independent tool calls can run in parallel
   - MCP handles concurrent requests efficiently

## Security

### API Key Protection

- Never commit .env files
- Use environment variables in production
- Rotate API keys regularly
- Monitor API usage for anomalies

### Data Privacy

- No data is stored permanently
- Cache is in-memory only
- No logging of sensitive data
- API responses cached with TTL

## Support and Resources

- Ahrefs API Documentation: https://ahrefs.com/api/documentation
- Model Context Protocol: https://modelcontextprotocol.io
- GitHub Issues: [Repository URL]

## Changelog

### Version 1.0.0

- Initial release
- 6 core tools for keyword research
- MCP integration
- Caching layer
- Comprehensive documentation
