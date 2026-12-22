/**
 * Repository secret scanner — exits 1 on ANY leaked key, JWT, private key, or forbidden fallback.
 * Runs inside `npm run build` and GitHub Actions CI.
 */
import fs from 'node:fs';
import path from 'node:path';

const IGNORE_DIRS = new Set([
  '.git',
  '.vercel',
  'node_modules',
  '.next',
  'out',
  'dist',
  'coverage',
]);
const IGNORE_FILES = new Set(['.env.example', 'package-lock.json']);
const TEXT_EXT = new Set([
  '.ts',
  '.tsx',
  '.js',
  '.jsx',
  '.mjs',
  '.cjs',
  '.json',
  '.md',
  '.sql',
  '.yml',
  '.yaml',
  '.toml',
  '.css',
]);

const PATTERNS = [
  { name: 'Razorpay key literal', re: /rzp_(?:live|test)_[A-Za-z0-9]{10,}/ },
  { name: 'Private key block', re: /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/ },
  {
    name: 'Hardcoded JWT token',
    re: /eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9\.[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}/,
  },
  { name: 'Resend API key literal', re: /\bre_[A-Za-z0-9]{20,}/ },
  { name: 'Forbidden sandbox Resend sender', re: /onboarding@resend\.dev/ },
];

// Exclude this scanner itself and docs explaining rules
const SELF_SKIP = new Set([
  path.normalize('scripts/scan-secrets.mjs'),
  path.normalize('AGENTS.md'),
  path.normalize('docs/SECURITY.md'),
]);

function walk(dir, root) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (IGNORE_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walk(full, root));
    } else if (entry.isFile()) {
      if (IGNORE_FILES.has(entry.name)) continue;
      const rel = path.relative(root, full);
      if (SELF_SKIP.has(path.normalize(rel))) continue;
      if (TEXT_EXT.has(path.extname(entry.name))) out.push({ full, rel });
    }
  }
  return out;
}

const root = process.cwd();
const files = walk(root, root);
const findings = [];

for (const { full, rel } of files) {
  const content = fs.readFileSync(full, 'utf8');
  for (const { name, re } of PATTERNS) {
    if (re.test(content)) {
      findings.push(`${rel}: ${name}`);
    }
  }
}

if (findings.length > 0) {
  console.error('[scan-secrets] FAIL — potential secret(s) detected:');
  for (const f of findings) console.error(`  - ${f}`);
  process.exit(1);
}

console.log(`[scan-secrets] PASS (${files.length} files scanned)`);
