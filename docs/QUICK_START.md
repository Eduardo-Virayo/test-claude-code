# Quick Start Guide

Get up and running with the Ahrefs Keyword Research Skill in 5 minutes.

## Prerequisites

- Node.js 18 or higher
- Ahrefs API key (get one at https://ahrefs.com/api)
- Claude Desktop (for MCP integration)

## Installation Steps

### 1. Clone and Install

```bash
git clone <repository-url>
cd test-claude-code
npm install
```

### 2. Configure Environment

```bash
cp .env.example .env
```

Edit `.env` and add your API key:
```env
AHREFS_API_KEY=your_api_key_here
```

### 3. Build the Project

```bash
npm run build
```

### 4. Test the Build

```bash
npm start
```

You should see: `Ahrefs Keyword Research MCP Server running on stdio`

## Claude Desktop Integration

### 1. Find Your Config File

- **macOS**: `~/Library/Application Support/Claude/claude_desktop_config.json`
- **Windows**: `%APPDATA%\Claude\claude_desktop_config.json`

### 2. Add the Skill

Edit the config file (create it if it doesn't exist):

```json
{
  "mcpServers": {
    "ahrefs-keyword-research": {
      "command": "node",
      "args": [
        "/FULL/PATH/TO/test-claude-code/dist/index.js"
      ],
      "env": {
        "AHREFS_API_KEY": "your_api_key_here"
      }
    }
  }
}
```

**Important**: Replace `/FULL/PATH/TO/` with the actual absolute path to your project.

### 3. Restart Claude Desktop

Completely quit and restart Claude Desktop for changes to take effect.

## Your First Keyword Research

Open Claude Desktop and try:

```
User: "Research the keyword 'seo tools' and give me the top 10 related keyword ideas"

Claude will use the keyword_research tool to fetch data from Ahrefs and provide results.
```

## Example Queries

### 1. Basic Keyword Research
```
"I need keyword ideas for 'email marketing software'"
```

### 2. Check Search Volume
```
"What's the search volume for 'seo tools', 'keyword research', and 'backlink checker'?"
```

### 3. Competitor Analysis
```
"Analyze the organic keywords for ahrefs.com"
```

### 4. Content Ideas
```
"Find me question-based keywords related to 'content marketing'"
```

### 5. Content Gap Analysis
```
"Compare mysite.com against competitor1.com and competitor2.com to find content gaps"
```

## Verify It's Working

You can verify the integration by asking Claude:

```
"What keyword research tools do you have access to?"
```

Claude should list the 6 available tools:
1. keyword_research
2. search_volume
3. keyword_overview
4. keyword_suggestions
5. competitor_analysis
6. content_gap

## Troubleshooting

### Tools Not Showing Up?

1. Check config file path is correct
2. Verify JSON syntax is valid
3. Ensure absolute path to dist/index.js
4. Restart Claude Desktop completely

### API Errors?

1. Verify API key is correct
2. Check API key has required permissions
3. Ensure you haven't exceeded rate limits

### Build Errors?

```bash
# Clean and rebuild
npm run clean
npm install
npm run build
```

## Next Steps

- Read the [Complete Documentation](./SKILL_DOCUMENTATION.md)
- Check out [Usage Examples](../examples/usage-examples.ts)
- Review the [README](../README.md)

## Getting Help

If you encounter issues:

1. Check the troubleshooting section above
2. Review error messages in Claude Desktop console
3. Check the project's GitHub issues
4. Refer to the complete documentation

## What's Next?

Now that you have the skill working, you can:

- Use it for client keyword research
- Analyze competitor strategies
- Find content opportunities
- Build keyword lists
- Track keyword metrics over time

Happy keyword researching!
