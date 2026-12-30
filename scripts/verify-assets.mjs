import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve('dist');
const MAX_IMAGE_BYTES = 150 * 1024; // 150 KB strict budget per emitted raster image
const IMAGE_EXTENSIONS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.avif']);

const REQUIRED_ROUTES = [
  'index.html',
  'en/index.html',
  'cv/index.html',
  'en/cv/index.html',
  '404.html',
  'proyectos/ai-linear-regression-c/index.html',
  'proyectos/odoo-fitness-erp/index.html',
  'proyectos/clothing-inventory-platform/index.html',
  'en/projects/ai-linear-regression-c/index.html',
  'en/projects/odoo-fitness-erp/index.html',
  'en/projects/clothing-inventory-platform/index.html',
];

function walk(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walk(full));
    } else {
      results.push(full);
    }
  }
  return results;
}

if (!fs.existsSync(DIST_DIR)) {
  console.error('❌ dist/ directory not found. Run `npm run build` first.');
  process.exit(1);
}

let failed = false;

// 1. Verify required bilingual routes exist
for (const route of REQUIRED_ROUTES) {
  const target = path.join(DIST_DIR, route);
  if (!fs.existsSync(target)) {
    console.error(`❌ Missing expected build route: ${route}`);
    failed = true;
  }
}

// 2. Verify image optimization budgets
const files = walk(DIST_DIR);
const rasterImages = files.filter((file) =>
  IMAGE_EXTENSIONS.has(path.extname(file).toLowerCase())
);

const hasModernFormat = rasterImages.some((f) => /\.(avif|webp)$/i.test(f));
if (!hasModernFormat) {
  console.error('❌ Expected optimized .avif or .webp images in dist/, found none.');
  failed = true;
}

for (const img of rasterImages) {
  const size = fs.statSync(img).size;
  const rel = path.relative(DIST_DIR, img);
  const kb = (size / 1024).toFixed(1);
  if (size > MAX_IMAGE_BYTES) {
    console.error(`❌ Image exceeds 150 KB budget: ${rel} (${kb} KB)`);
    failed = true;
  } else {
    console.log(`✓ Image within budget: ${rel} (${kb} KB)`);
  }
}

if (failed) {
  process.exit(1);
}

console.log(
  `✅ Verified ${REQUIRED_ROUTES.length} bilingual routes and ${rasterImages.length} optimized image variants.`
);
