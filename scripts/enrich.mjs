#!/usr/bin/env node
/**
 * Company Enrichment Script
 *
 * Usage:
 *   node scripts/enrich.mjs --strategy=duckduckgo --input=data.csv
 *   node scripts/enrich.mjs --strategy=swapcard --dry-run
 *   node scripts/enrich.mjs --test
 */

import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';

// ============================================================================
// CONFIG
// ============================================================================

const CONFIG = {
  defaultInput: 'whx_dubai_2026_enriched.csv',
  headless: true,
  delayMs: 2000,
  saveEvery: 25,
  swapcard: {
    baseUrl: 'https://connections.whxevents.com/widget/event/whx-dubai-2026/exhibitors/RXZlbnRWaWV3XzEyMjUzMzU=',
  },
};

// ============================================================================
// CSV UTILS
// ============================================================================

function parseCsv(content) {
  if (content.charCodeAt(0) === 0xFEFF) content = content.slice(1);
  const lines = content.split('\n');
  const headers = parseCsvLine(lines[0]);
  const rows = [];
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;
    const values = parseCsvLine(line);
    const row = {};
    headers.forEach((h, idx) => { row[h] = values[idx] || ''; });
    rows.push(row);
  }
  return { headers, rows };
}

function parseCsvLine(line) {
  const result = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') { current += '"'; i++; }
      else inQuotes = !inQuotes;
    } else if (char === ',' && !inQuotes) {
      result.push(current);
      current = '';
    } else {
      current += char;
    }
  }
  result.push(current);
  return result;
}

function escapeCsv(value) {
  if (!value) return '';
  const str = String(value);
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return '"' + str.replace(/"/g, '""') + '"';
  }
  return str;
}

function writeCsv(filename, headers, rows) {
  const lines = [headers.map(escapeCsv).join(',')];
  for (const row of rows) {
    lines.push(headers.map(h => escapeCsv(row[h] || '')).join(','));
  }
  fs.writeFileSync(filename, lines.join('\n'), 'utf-8');
}

// ============================================================================
// LOGGING
// ============================================================================

const log = {
  info: (msg) => console.log(`[INFO] ${msg}`),
  warn: (msg) => console.log(`[WARN] ${msg}`),
  error: (msg) => console.error(`[ERROR] ${msg}`),
  progress: (current, total, found) => {
    process.stdout.write(`\r[${current}/${total}] Found: ${found}`);
  },
};

// ============================================================================
// STRATEGIES
// ============================================================================

async function searchDuckDuckGo(page, company, country) {
  const result = { linkedin: '', website: '' };

  try {
    // Search for LinkedIn
    const linkedinQuery = `${company} ${country || ''} site:linkedin.com/company`;
    await page.goto(`https://duckduckgo.com/?q=${encodeURIComponent(linkedinQuery)}&ia=web`, {
      waitUntil: 'domcontentloaded',
      timeout: 15000,
    });
    await sleep(1500);

    const links = await page.evaluate(() =>
      Array.from(document.querySelectorAll('a[href]')).map(a => a.href)
    );

    for (const link of links) {
      if (link.includes('linkedin.com/company/') && !result.linkedin) {
        result.linkedin = link.split('?')[0];
        break;
      }
    }

    // Search for website
    await sleep(500);
    const websiteQuery = `${company} ${country || ''} official website`;
    await page.goto(`https://duckduckgo.com/?q=${encodeURIComponent(websiteQuery)}&ia=web`, {
      waitUntil: 'domcontentloaded',
      timeout: 15000,
    });
    await sleep(1500);

    const websiteLinks = await page.evaluate(() =>
      Array.from(document.querySelectorAll('a[href]')).map(a => a.href)
    );

    const skipDomains = ['linkedin.com', 'facebook.com', 'twitter.com', 'instagram.com',
                         'youtube.com', 'wikipedia.org', 'bloomberg.com', 'crunchbase.com',
                         'duckduckgo.com'];

    for (const link of websiteLinks) {
      if (link.startsWith('http') && !skipDomains.some(d => link.includes(d))) {
        result.website = link.split('?')[0];
        break;
      }
    }
  } catch (e) {
    log.warn(`DuckDuckGo search failed for ${company}: ${e.message}`);
  }

  return result;
}

async function scrapeSwapcard(page, company) {
  const result = { linkedin: '', website: '', instagram: '', facebook: '', twitter: '', email: '', phone: '' };

  try {
    await page.goto(CONFIG.swapcard.baseUrl, { waitUntil: 'domcontentloaded', timeout: 15000 });
    await sleep(1000);

    const searchInput = page.locator('input').first();
    await searchInput.waitFor({ timeout: 5000 });
    await searchInput.fill(company.substring(0, 25));
    await sleep(1200);

    const exhibitorLink = page.locator('a[href*="/exhibitor/"]').first();
    if (await exhibitorLink.count() > 0) {
      await exhibitorLink.click({ timeout: 3000 });
      await sleep(800);

      const links = await page.evaluate(() =>
        Array.from(document.querySelectorAll('a[href]')).map(a => a.href)
      );

      for (const href of links) {
        if (!href) continue;
        if (href.includes('linkedin.com') && !result.linkedin) result.linkedin = href;
        else if (href.includes('instagram.com') && !result.instagram) result.instagram = href;
        else if (href.includes('facebook.com') && !result.facebook) result.facebook = href;
        else if ((href.includes('twitter.com') || href.includes('x.com/')) && !result.twitter) result.twitter = href;
        else if (href.startsWith('mailto:')) result.email = href.replace('mailto:', '');
        else if (href.startsWith('tel:')) result.phone = href.replace('tel:', '');
        else if (href.startsWith('http') && !result.website &&
                 !['swapcard', 'whxevents', 'linkedin', 'instagram', 'facebook', 'twitter', 'x.com', 'youtube']
                   .some(d => href.includes(d))) {
          result.website = href;
        }
      }
    }
  } catch (e) {
    log.warn(`Swapcard scrape failed for ${company}: ${e.message}`);
  }

  return result;
}

// ============================================================================
// MAIN ENRICHMENT LOOP
// ============================================================================

async function enrich(options) {
  const { inputFile, strategy, dryRun } = options;

  log.info(`Strategy: ${strategy}`);
  log.info(`Input: ${inputFile}`);
  log.info(`Dry run: ${dryRun}`);

  // Read data
  const content = fs.readFileSync(inputFile, 'utf-8');
  const { headers, rows } = parseCsv(content);

  // Ensure enrichment columns exist
  const enrichCols = ['Website', 'LinkedIn', 'Instagram', 'Facebook', 'Twitter', 'Email', 'Phone', 'Processed'];
  const finalHeaders = [...headers.filter(h => !enrichCols.includes(h)), ...enrichCols];

  // Find unprocessed rows (single Processed column for all strategies)
  const processedCol = 'Processed';
  if (!finalHeaders.includes(processedCol)) finalHeaders.push(processedCol);

  const toProcess = rows.filter(row => row[processedCol] !== 'true');

  log.info(`Total: ${rows.length}, To process: ${toProcess.length}`);

  if (toProcess.length === 0) {
    log.info('All companies already processed!');
    return;
  }

  if (dryRun) {
    log.info('Dry run - would process:');
    toProcess.slice(0, 5).forEach(r => console.log(`  - ${r['Company']}`));
    if (toProcess.length > 5) console.log(`  ... and ${toProcess.length - 5} more`);
    return;
  }

  // Launch browser
  const browser = await chromium.launch({ headless: CONFIG.headless });
  const context = await browser.newContext();
  const page = await context.newPage();

  let processed = 0;
  let found = 0;
  const startTime = Date.now();

  try {
    for (const row of toProcess) {
      const company = row['Company'];
      processed++;

      log.progress(processed, toProcess.length, found);

      // Run strategy
      let result;
      if (strategy === 'duckduckgo') {
        result = await searchDuckDuckGo(page, company, row['Country']);
      } else if (strategy === 'swapcard') {
        result = await scrapeSwapcard(page, company);
      }

      // Update row
      if (result) {
        if (result.linkedin) row['LinkedIn'] = result.linkedin;
        if (result.website) row['Website'] = result.website;
        if (result.instagram) row['Instagram'] = result.instagram;
        if (result.facebook) row['Facebook'] = result.facebook;
        if (result.twitter) row['Twitter'] = result.twitter;
        if (result.email) row['Email'] = result.email;
        if (result.phone) row['Phone'] = result.phone;

        if (result.linkedin || result.website) found++;
      }

      row[processedCol] = 'true';

      // Save progress
      if (processed % CONFIG.saveEvery === 0) {
        writeCsv(inputFile, finalHeaders, rows);
        log.info(`\nSaved progress`);
      }

      await sleep(CONFIG.delayMs);
    }
  } finally {
    await browser.close();
    writeCsv(inputFile, finalHeaders, rows);
  }

  const elapsed = ((Date.now() - startTime) / 1000 / 60).toFixed(1);
  console.log('\n');
  log.info(`Complete! Processed: ${processed}, Found: ${found}, Time: ${elapsed}m`);
}

// ============================================================================
// TESTS
// ============================================================================

async function runTests() {
  log.info('Running tests...\n');
  let passed = 0;
  let failed = 0;

  // Test CSV parsing
  try {
    const testCsv = 'Name,Value\n"Test, Inc",123\nSimple,456';
    const { headers, rows } = parseCsv(testCsv);
    assert(headers.length === 2, 'CSV headers count');
    assert(rows.length === 2, 'CSV rows count');
    assert(rows[0]['Name'] === 'Test, Inc', 'CSV quoted value');
    passed++;
    console.log('  ✓ CSV parsing');
  } catch (e) {
    failed++;
    console.log(`  ✗ CSV parsing: ${e.message}`);
  }

  // Test CSV escaping
  try {
    assert(escapeCsv('simple') === 'simple', 'Simple value');
    assert(escapeCsv('with,comma') === '"with,comma"', 'Value with comma');
    assert(escapeCsv('with"quote') === '"with""quote"', 'Value with quote');
    passed++;
    console.log('  ✓ CSV escaping');
  } catch (e) {
    failed++;
    console.log(`  ✗ CSV escaping: ${e.message}`);
  }

  // Test progress tracking
  try {
    const testData = [
      { Company: 'A', Processed: 'true' },
      { Company: 'B', Processed: '' },
      { Company: 'C' },
    ];
    const unprocessed = testData.filter(r => r['Processed'] !== 'true');
    assert(unprocessed.length === 2, 'Unprocessed count');
    passed++;
    console.log('  ✓ Progress tracking');
  } catch (e) {
    failed++;
    console.log(`  ✗ Progress tracking: ${e.message}`);
  }

  console.log(`\nTests: ${passed} passed, ${failed} failed`);
  process.exit(failed > 0 ? 1 : 0);
}

function assert(condition, msg) {
  if (!condition) throw new Error(`Assertion failed: ${msg}`);
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// ============================================================================
// CLI
// ============================================================================

function parseArgs() {
  const args = process.argv.slice(2);
  const options = {
    inputFile: CONFIG.defaultInput,
    strategy: 'duckduckgo',
    dryRun: false,
    test: false,
    help: false,
  };

  for (const arg of args) {
    if (arg === '--help' || arg === '-h') options.help = true;
    else if (arg === '--test') options.test = true;
    else if (arg === '--dry-run') options.dryRun = true;
    else if (arg.startsWith('--strategy=')) options.strategy = arg.split('=')[1];
    else if (arg.startsWith('--input=')) options.inputFile = arg.split('=')[1];
  }

  return options;
}

function showHelp() {
  console.log(`
Company Enrichment Script

Usage:
  node scripts/enrich.mjs [options]

Options:
  --strategy=NAME   Enrichment strategy: duckduckgo, swapcard (default: duckduckgo)
  --input=FILE      Input CSV file (default: ${CONFIG.defaultInput})
  --dry-run         Show what would be processed without doing it
  --test            Run unit tests
  --help            Show this help

Examples:
  node scripts/enrich.mjs --strategy=duckduckgo --dry-run
  node scripts/enrich.mjs --strategy=swapcard --input=companies.csv
  node scripts/enrich.mjs --test
`);
}

// ============================================================================
// ENTRY POINT
// ============================================================================

const options = parseArgs();

if (options.help) {
  showHelp();
} else if (options.test) {
  runTests();
} else {
  enrich(options).catch(e => {
    log.error(e.message);
    process.exit(1);
  });
}
