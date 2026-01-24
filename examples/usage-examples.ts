/**
 * Usage Examples for Ahrefs Keyword Research Skill
 */

import {
  handleKeywordResearch,
  handleSearchVolume,
  handleKeywordOverview,
  handleKeywordSuggestions,
  handleCompetitorAnalysis,
  handleContentGap,
} from '../src/ahrefs/handlers';

/**
 * Example 1: Comprehensive Keyword Research
 */
async function example1_keywordResearch() {
  console.log('Example 1: Comprehensive Keyword Research\n');

  const result = await handleKeywordResearch({
    keyword: 'seo tools',
    country: 'us',
    limit: 50,
  });

  if (result.success) {
    console.log('Keyword Research Results:');
    console.log(JSON.stringify(result.data, null, 2));
  } else {
    console.error('Error:', result.error);
  }
}

/**
 * Example 2: Bulk Search Volume Check
 */
async function example2_searchVolume() {
  console.log('\nExample 2: Bulk Search Volume Check\n');

  const keywords = [
    'seo tools',
    'keyword research',
    'backlink analysis',
    'rank tracker',
    'site audit',
  ];

  const result = await handleSearchVolume({
    keywords,
    country: 'us',
  });

  if (result.success) {
    console.log('Search Volume Results:');
    console.log(JSON.stringify(result.data, null, 2));
  } else {
    console.error('Error:', result.error);
  }
}

/**
 * Example 3: Detailed Keyword Overview
 */
async function example3_keywordOverview() {
  console.log('\nExample 3: Detailed Keyword Overview\n');

  const result = await handleKeywordOverview({
    keyword: 'seo tools',
    country: 'us',
  });

  if (result.success) {
    console.log('Keyword Overview:');
    console.log(JSON.stringify(result.data, null, 2));
  } else {
    console.error('Error:', result.error);
  }
}

/**
 * Example 4: Question Keywords for Content
 */
async function example4_questionKeywords() {
  console.log('\nExample 4: Question Keywords for Content\n');

  const result = await handleKeywordSuggestions({
    keyword: 'seo',
    mode: 'questions',
    limit: 20,
    country: 'us',
  });

  if (result.success) {
    console.log('Question Keywords:');
    console.log(JSON.stringify(result.data, null, 2));
  } else {
    console.error('Error:', result.error);
  }
}

/**
 * Example 5: Competitor Keyword Analysis
 */
async function example5_competitorAnalysis() {
  console.log('\nExample 5: Competitor Keyword Analysis\n');

  const result = await handleCompetitorAnalysis({
    domain: 'ahrefs.com',
    limit: 30,
    country: 'us',
  });

  if (result.success) {
    console.log('Competitor Analysis:');
    console.log(JSON.stringify(result.data, null, 2));
  } else {
    console.error('Error:', result.error);
  }
}

/**
 * Example 6: Content Gap Analysis
 */
async function example6_contentGap() {
  console.log('\nExample 6: Content Gap Analysis\n');

  const result = await handleContentGap({
    targetDomain: 'yoursite.com',
    competitors: ['competitor1.com', 'competitor2.com'],
    limit: 25,
    country: 'us',
  });

  if (result.success) {
    console.log('Content Gap Opportunities:');
    console.log(JSON.stringify(result.data, null, 2));
  } else {
    console.error('Error:', result.error);
  }
}

/**
 * SEO Agency Workflow Example
 */
async function agencyWorkflow() {
  console.log('\n=== SEO Agency Workflow Example ===\n');

  const clientKeyword = 'digital marketing services';
  const clientDomain = 'clientsite.com';
  const competitors = ['competitor1.com', 'competitor2.com', 'competitor3.com'];

  // Step 1: Research the main keyword
  console.log('Step 1: Researching main keyword...');
  const research = await handleKeywordResearch({
    keyword: clientKeyword,
    country: 'us',
    limit: 100,
  });

  if (research.success) {
    console.log(`Found ${research.data.totalIdeas} keyword ideas`);
  }

  // Step 2: Analyze top competitors
  console.log('\nStep 2: Analyzing competitors...');
  for (const competitor of competitors.slice(0, 2)) {
    const analysis = await handleCompetitorAnalysis({
      domain: competitor,
      limit: 50,
      country: 'us',
    });

    if (analysis.success) {
      console.log(`${competitor}: ${analysis.data.organicKeywords} organic keywords, ${analysis.data.organicTraffic} traffic`);
    }
  }

  // Step 3: Find content gaps
  console.log('\nStep 3: Finding content gap opportunities...');
  const gaps = await handleContentGap({
    targetDomain: clientDomain,
    competitors: competitors,
    limit: 50,
    country: 'us',
  });

  if (gaps.success) {
    console.log(`Found ${gaps.data.total} content gap opportunities`);
  }

  // Step 4: Get question keywords for content strategy
  console.log('\nStep 4: Finding question keywords for content...');
  const questions = await handleKeywordSuggestions({
    keyword: clientKeyword,
    mode: 'questions',
    limit: 30,
    country: 'us',
  });

  if (questions.success) {
    console.log(`Found ${questions.data.total} question-based keywords`);
  }

  console.log('\n=== Workflow Complete ===');
}

// Run examples if this file is executed directly
if (require.main === module) {
  (async () => {
    try {
      await example1_keywordResearch();
      await example2_searchVolume();
      await example3_keywordOverview();
      await example4_questionKeywords();
      await example5_competitorAnalysis();
      await example6_contentGap();
      await agencyWorkflow();
    } catch (error) {
      console.error('Error running examples:', error);
    }
  })();
}

export {
  example1_keywordResearch,
  example2_searchVolume,
  example3_keywordOverview,
  example4_questionKeywords,
  example5_competitorAnalysis,
  example6_contentGap,
  agencyWorkflow,
};
