import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const FORBIDDEN_STRINGS = [
  '[FICTIONAL PLACEHOLDER – REPLACE BEFORE PUBLICATION] Our managers started agreeing on owners before leaving meetings.',
  '[FICTIONAL PLACEHOLDER – REPLACE BEFORE PUBLICATION] The debrief made it easy to talk about how we hand work over.',
  '[FICTIONAL PLACEHOLDER',
];

const FORBIDDEN_COPY_TERMS = [
  /\bunlock potential\b/i,
  /\bworld-class\b/i,
  /\bguaranteed results\b/i,
  /\bindia['’]s first\b/i,
  /\btransform your\b/i,
  /\bempower your\b/i,
];

const DIST_CLIENT = join(process.cwd(), 'dist', 'client');

function walkHtmlFiles(dir, files = []) {
  for (const entry of readdirSync(dir)) {
    const fullPath = join(dir, entry);
    const stat = statSync(fullPath);
    if (stat.isDirectory()) {
      walkHtmlFiles(fullPath, files);
    } else if (entry.endsWith('.html')) {
      files.push(fullPath);
    }
  }
  return files;
}

let hasFailure = false;
let htmlFiles = [];

try {
  htmlFiles = walkHtmlFiles(DIST_CLIENT);
} catch (error) {
  console.error(`Production check failed: could not read ${DIST_CLIENT}. Run astro build first.`);
  process.exit(1);
}

for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  for (const forbidden of FORBIDDEN_STRINGS) {
    if (html.includes(forbidden)) {
      console.error(`ERROR [forbidden-placeholder] in ${file}: found "${forbidden}"`);
      hasFailure = true;
    }
  }

  const visibleText = html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ');

  for (const pattern of FORBIDDEN_COPY_TERMS) {
    if (pattern.test(visibleText)) {
      console.error(`ERROR [forbidden-copy] in ${file}: matched ${pattern}`);
      hasFailure = true;
    }
  }

  const h1Count = (html.match(/<h1\b/g) || []).length;
  if (h1Count !== 1) {
    console.error(`ERROR [seo-h1] in ${file}: expected 1 <h1>, found ${h1Count}`);
    hasFailure = true;
  }

  const imgs = html.match(/<img\b[^>]*>/g) || [];
  for (const img of imgs) {
    if (!/\balt=/.test(img)) {
      console.error(`ERROR [a11y-alt] in ${file}: <img> missing alt attribute: ${img}`);
      hasFailure = true;
    }
    if (!/\bwidth=/.test(img) || !/\bheight=/.test(img)) {
      console.error(`ERROR [cls-dims] in ${file}: <img> missing width/height: ${img}`);
      hasFailure = true;
    }
  }

  if (!/<link\s[^>]*rel=["']?canonical["']?/i.test(html)) {
    console.error(`ERROR [seo-canonical] in ${file}: missing canonical link`);
    hasFailure = true;
  }
  if (!/<title>[^<]+<\/title>/i.test(html)) {
    console.error(`ERROR [seo-title] in ${file}: missing <title>`);
    hasFailure = true;
  }
  if (!/<meta\s[^>]*name=["']?description["']?/i.test(html)) {
    console.error(`ERROR [seo-description] in ${file}: missing meta description`);
    hasFailure = true;
  }
}

console.log(`Checked ${htmlFiles.length} HTML files for placeholders, forbidden copy, H1, alt, dimensions, canonical, title, description.`);

if (hasFailure) {
  console.error('Production build check FAILED.');
  process.exit(1);
}

console.log(`Production build check PASSED across ${htmlFiles.length} HTML files.`);
