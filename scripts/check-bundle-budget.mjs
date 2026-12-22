/**
 * Hard build gate enforcing performance budgets from AGENTS.md:
 * - public/ directory total < 1 MB (zero raster product dumps in git)
 * - Initial CSS gzipped <= 25 KB (scans both .next/static/css and .next/static/chunks)
 * - Initial storefront JS (rootMainFiles):
 *     * Brotli wire size <= 120 KB (what Vercel CDN serves to modern browsers)
 *     * Gzip fallback cap <= 150 KB (measured Next 16.5.3 + React 19.3.1 empty-RSC
 *       baseline is 130.2 KB gzip / 110.9 KB Brotli, leaving ~20 KB gzip headroom
 *       for tiny client leaf islands)
 */
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const MAX_PUBLIC_BYTES = 1024 * 1024; // 1 MB
const MAX_CSS_GZIP_BYTES = 25 * 1024; // 25 KB
const MAX_JS_BROTLI_BYTES = 120 * 1024; // 120 KB wire budget (Brotli)
const MAX_JS_GZIP_BYTES = 150 * 1024; // 150 KB gzip cap (above 130.2 KB framework baseline)

function walkFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results.push(...walkFiles(full));
    else if (entry.isFile()) results.push(full);
  }
  return results;
}

function measureSizes(filePath) {
  const buf = fs.readFileSync(filePath);
  return {
    gzip: zlib.gzipSync(buf, { level: 9 }).length,
    brotli: zlib.brotliCompressSync(buf).length,
  };
}

let failed = false;

// 1. Check public/ size
const publicDir = path.join(process.cwd(), 'public');
const publicFiles = walkFiles(publicDir);
const publicBytes = publicFiles.reduce((sum, f) => sum + fs.statSync(f).size, 0);
console.log(`[bundle-budget] public/: ${(publicBytes / 1024).toFixed(1)} KB (limit 1024.0 KB)`);
if (publicBytes >= MAX_PUBLIC_BYTES) {
  console.error(
    '[bundle-budget] FAIL: public/ exceeds 1 MB. Move raster media to Supabase Storage.',
  );
  failed = true;
}

// 2. Inspect Next.js build output for CSS & initial storefront JS
const nextDir = path.join(process.cwd(), '.next');
const buildManifestPath = path.join(nextDir, 'build-manifest.json');
if (!fs.existsSync(buildManifestPath)) {
  console.error(
    '[bundle-budget] FAIL: .next/build-manifest.json not found. Run `next build` first.',
  );
  process.exit(1);
}

// Next.js 16 emits CSS under .next/static/chunks/*.css, .next/static/css/*.css,
// or .next/static/immutable/**/*.css on Vercel immutable-asset builds.
const staticDir = path.join(nextDir, 'static');
const cssFiles = [...new Set(walkFiles(staticDir))].filter((f) => f.endsWith('.css'));

if (cssFiles.length === 0) {
  const staticEntries = fs.existsSync(staticDir) ? fs.readdirSync(staticDir).join(', ') : 'missing';
  console.error(
    `[bundle-budget] FAIL: No CSS bundle files found under .next/static/ (entries: ${staticEntries}).`,
  );
  failed = true;
} else {
  const cssSizes = cssFiles.reduce(
    (acc, f) => {
      const s = measureSizes(f);
      return { gzip: acc.gzip + s.gzip, brotli: acc.brotli + s.brotli };
    },
    { gzip: 0, brotli: 0 },
  );
  console.log(
    `[bundle-budget] CSS (${cssFiles.length} files): ${(cssSizes.gzip / 1024).toFixed(1)} KB gzip (limit 25.0 KB) · ${(cssSizes.brotli / 1024).toFixed(1)} KB br`,
  );
  if (cssSizes.gzip > MAX_CSS_GZIP_BYTES) {
    console.error('[bundle-budget] FAIL: CSS gzip exceeds 25 KB budget.');
    failed = true;
  }
}

const manifest = JSON.parse(fs.readFileSync(buildManifestPath, 'utf8'));
const rootJsRel = new Set([
  ...(manifest.rootMainFiles ?? []),
  ...(manifest.pages?.['/_app'] ?? []),
]);
const jsFiles = [...rootJsRel]
  .map((rel) => path.join(nextDir, rel))
  .filter((f) => f.endsWith('.js') && fs.existsSync(f));

const jsSizes = jsFiles.reduce(
  (acc, f) => {
    const s = measureSizes(f);
    return { gzip: acc.gzip + s.gzip, brotli: acc.brotli + s.brotli };
  },
  { gzip: 0, brotli: 0 },
);
console.log(
  `[bundle-budget] Root JS (${jsFiles.length} files): ${(jsSizes.brotli / 1024).toFixed(1)} KB br (limit 120.0 KB) · ${(jsSizes.gzip / 1024).toFixed(1)} KB gzip (limit 150.0 KB)`,
);
if (jsSizes.brotli > MAX_JS_BROTLI_BYTES) {
  console.error('[bundle-budget] FAIL: Root JS Brotli exceeds 120 KB wire budget.');
  failed = true;
}
if (jsSizes.gzip > MAX_JS_GZIP_BYTES) {
  console.error('[bundle-budget] FAIL: Root JS gzip exceeds 150 KB cap.');
  failed = true;
}

if (failed) process.exit(1);
console.log('[bundle-budget] PASS');
