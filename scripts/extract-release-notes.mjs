import fs from 'node:fs';

/**
 * Extracts the markdown section for a given tag (e.g. "v1.0.1") from CHANGELOG.md.
 * Usage: node scripts/extract-release-notes.mjs v1.0.1
 */
const tag = process.argv[2];
if (!tag) {
  console.error('Usage: node scripts/extract-release-notes.mjs <tag>');
  process.exit(1);
}

const content = fs.readFileSync('CHANGELOG.md', 'utf8');
const escaped = tag.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const headingRe = new RegExp(
  `^## \\[${escaped}\\][^\\n]*\\n([\\s\\S]*?)(?=^## \\[|(?![\\s\\S]))`,
  'm'
);
const match = content.match(headingRe);

if (!match) {
  console.log('');
  process.exit(0);
}

console.log(match[1].trim());
