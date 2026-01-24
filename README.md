# Ahrefs Keyword Research Skill

A professional keyword research skill powered by Ahrefs API for SEO agencies, built with Model Context Protocol (MCP) support for Claude AI.

## Features

- **Comprehensive Keyword Research**: Get search volume, keyword difficulty, CPC, and hundreds of keyword ideas
- **Search Volume Analysis**: Analyze multiple keywords at once for volume and metrics
- **Keyword Overview**: Detailed overview including SERP features and traffic potential
- **Keyword Suggestions**: Get suggestions, questions, and related keywords
- **Competitor Analysis**: Analyze competitor domains to find their top keywords and traffic
- **Content Gap Analysis**: Identify keyword opportunities by comparing against competitors
- **Intelligent Caching**: Built-in caching to reduce API calls and improve performance
- **MCP Integration**: Full Model Context Protocol support for Claude AI

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd test-claude-code
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
```bash
cp .env.example .env
```

Edit `.env` and add your Ahrefs API key:
```env
AHREFS_API_KEY=your_ahrefs_api_key_here
```

4. Build the project:
```bash
npm run build
```

## Usage

### Running the MCP Server

Start the MCP server:
```bash
npm start
```

Or run in development mode:
```bash
npm run dev
```

### Integrating with Claude Desktop

Add the following to your Claude Desktop configuration file:

**macOS**: `~/Library/Application Support/Claude/claude_desktop_config.json`
**Windows**: `%APPDATA%\Claude\claude_desktop_config.json`

```json
{
  "mcpServers": {
    "ahrefs-keyword-research": {
      "command": "node",
      "args": ["/path/to/test-claude-code/dist/index.js"],
      "env": {
        "AHREFS_API_KEY": "your_ahrefs_api_key_here"
      }
    }
  }
}
```

## Available Tools

### 1. keyword_research

Comprehensive keyword research including overview and keyword ideas.

**Parameters:**
- `keyword` (required): The target keyword to research
- `country` (optional): Two-letter country code (default: "us")
- `limit` (optional): Maximum number of keyword ideas (default: 100)
- `includeMetrics` (optional): Include detailed metrics (default: true)

**Example:**
```json
{
  "keyword": "seo tools",
  "country": "us",
  "limit": 50
}
```

### 2. search_volume

Get search volume data for multiple keywords.

**Parameters:**
- `keywords` (required): Array of keywords
- `country` (optional): Two-letter country code (default: "us")

**Example:**
```json
{
  "keywords": ["seo tools", "keyword research", "backlink analysis"],
  "country": "us"
}
```

### 3. keyword_overview

Get detailed overview for a single keyword.

**Parameters:**
- `keyword` (required): The keyword to analyze
- `country` (optional): Two-letter country code (default: "us")

**Example:**
```json
{
  "keyword": "seo tools",
  "country": "us"
}
```

### 4. keyword_suggestions

Get keyword suggestions, questions, or related keywords.

**Parameters:**
- `keyword` (required): The seed keyword
- `country` (optional): Two-letter country code (default: "us")
- `limit` (optional): Maximum suggestions (default: 100)
- `mode` (optional): "suggestions", "questions", or "related" (default: "suggestions")

**Example:**
```json
{
  "keyword": "seo",
  "mode": "questions",
  "limit": 50
}
```

### 5. competitor_analysis

Analyze a competitor domain for top keywords and traffic.

**Parameters:**
- `domain` (required): Competitor domain to analyze
- `limit` (optional): Maximum keywords to return (default: 50)
- `country` (optional): Two-letter country code (default: "us")

**Example:**
```json
{
  "domain": "ahrefs.com",
  "limit": 100
}
```

### 6. content_gap

Find content gap opportunities by comparing against competitors.

**Parameters:**
- `targetDomain` (required): Your domain
- `competitors` (required): Array of competitor domains
- `limit` (optional): Maximum gap keywords (default: 100)
- `country` (optional): Two-letter country code (default: "us")

**Example:**
```json
{
  "targetDomain": "yourdomain.com",
  "competitors": ["competitor1.com", "competitor2.com"],
  "limit": 50
}
```

## Use Cases for SEO Agencies

### 1. Client Keyword Research

Quickly research keywords for new clients:
```
Use keyword_research with the client's main target keyword to get comprehensive data and hundreds of related keyword ideas.
```

### 2. Content Strategy Planning

Identify content opportunities:
```
Use keyword_suggestions with mode="questions" to find question-based keywords perfect for blog content and FAQ pages.
```

### 3. Competitor Analysis

Understand competitor keyword strategies:
```
Use competitor_analysis to see what keywords competitors rank for and estimate their organic traffic value.
```

### 4. Content Gap Analysis

Find quick wins:
```
Use content_gap to identify keywords your competitors rank for but your client doesn't - these are low-hanging fruit opportunities.
```

### 5. Keyword Prioritization

Evaluate keyword lists:
```
Use search_volume to quickly check metrics for a list of potential target keywords and prioritize based on volume, difficulty, and CPC.
```

## Configuration

### Environment Variables

- `AHREFS_API_KEY` (required): Your Ahrefs API key
- `AHREFS_API_URL` (optional): Ahrefs API endpoint (default: https://api.ahrefs.com/v3)
- `CACHE_TTL_SECONDS` (optional): Cache TTL in seconds (default: 3600)
- `CACHE_ENABLED` (optional): Enable/disable caching (default: true)
- `RATE_LIMIT_REQUESTS_PER_MINUTE` (optional): Rate limit (default: 60)

### Caching

The skill includes intelligent caching to reduce API calls:
- Results are cached based on parameters
- Default TTL: 1 hour
- Automatic cleanup of expired entries
- Can be disabled via environment variable

## Development

### Project Structure

```
src/
├── ahrefs/
│   ├── client.ts      # Ahrefs API client
│   ├── handlers.ts    # Tool handlers
│   ├── skill.ts       # Skill definition
│   └── index.ts
├── mcp/
│   ├── server.ts      # MCP server implementation
│   └── index.ts
├── types/
│   ├── skill.ts       # Skill type definitions
│   ├── ahrefs.ts      # Ahrefs type definitions
│   └── index.ts
├── utils/
│   ├── cache.ts       # Caching utility
│   ├── config.ts      # Configuration management
│   └── index.ts
└── index.ts           # Main entry point
```

### Building

```bash
npm run build
```

### Development Mode

```bash
npm run dev
```

### Linting

```bash
npm run lint
```

## API Key

You'll need an Ahrefs API key to use this skill. Get one from:
https://ahrefs.com/api

## License

MIT

## Support

For issues and questions, please open an issue on the GitHub repository.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
