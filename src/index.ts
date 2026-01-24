#!/usr/bin/env node

/**
 * Ahrefs Keyword Research Skill - Main Entry Point
 */

import { startMCPServer } from './mcp';

async function main() {
  try {
    await startMCPServer();
  } catch (error) {
    console.error('Failed to start MCP server:', error);
    process.exit(1);
  }
}

main();

export * from './ahrefs';
export * from './mcp';
export * from './types';
export * from './utils';
