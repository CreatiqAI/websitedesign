#!/usr/bin/env node
/**
 * Generates branded gradient placeholders for /public/images/* until the
 * client supplies real photography (via image2.0 etc.).
 *
 * Brand palette:
 *   --ink-night       #0a0a14
 *   --ink-deep        #14132a
 *   --violet-aurora   #3e2f62
 *   --lavender-light  #b197fc
 *   --gold-champagne  #d4b27d
 *   --gold-ember      #b5915c
 *   --pearl           #f5efe6
 *
 * Each image:
 *   - Multi-stop linear gradient on a dim base
 *   - Subtle radial bloom + grain dots
 *   - Faint corner watermark "Lumina · 灵境 · placeholder"
 */
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __dirname = dirname(fileURLToPath(import.meta.url));
const PUBLIC_IMAGES = resolve(__dirname, '..', 'public', 'images');
mkdirSync(PUBLIC_IMAGES, { recursive: true });

/** Build the SVG markup for a placeholder. */
function buildSvg({ width, height, gradientAngle, accentX, accentY, accentColor, label }) {
  const dotGrid = [];
  const step = 22;
  for (let y = 0; y < height; y += step) {
    for (let x = 0; x < width; x += step) {
      // jittered dot positions for organic feel
      const jx = x + ((y * 31) % 9) - 4;
      const jy = y + ((x * 17) % 9) - 4;
      dotGrid.push(`<circle cx="${jx}" cy="${jy}" r="0.6" fill="#f5efe6" opacity="0.05"/>`);
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
  <defs>
    <linearGradient id="bg" gradientTransform="rotate(${gradientAngle})">
      <stop offset="0%" stop-color="#0a0a14"/>
      <stop offset="35%" stop-color="#14132a"/>
      <stop offset="60%" stop-color="#3e2f62"/>
      <stop offset="85%" stop-color="#7a6ea8"/>
      <stop offset="100%" stop-color="#d4b27d"/>
    </linearGradient>
    <radialGradient id="accent" cx="${accentX}%" cy="${accentY}%" r="65%">
      <stop offset="0%" stop-color="${accentColor}" stop-opacity="0.55"/>
      <stop offset="55%" stop-color="${accentColor}" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="${accentColor}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="vignette" cx="50%" cy="50%" r="75%">
      <stop offset="60%" stop-color="#0a0a14" stop-opacity="0"/>
      <stop offset="100%" stop-color="#0a0a14" stop-opacity="0.6"/>
    </radialGradient>
  </defs>
  <rect width="${width}" height="${height}" fill="url(#bg)"/>
  <rect width="${width}" height="${height}" fill="url(#accent)"/>
  ${dotGrid.join('')}
  <rect width="${width}" height="${height}" fill="url(#vignette)"/>
  <g font-family="Georgia, 'Times New Roman', serif" font-style="italic" fill="#f5efe6" opacity="0.18">
    <text x="${width - 24}" y="${height - 24}" text-anchor="end" font-size="${Math.round(width / 38)}">${label}</text>
  </g>
</svg>`;
}

/** Render an SVG buffer to either JPG or PNG at the given destination. */
async function render({ name, width, height, ext, gradientAngle, accentX, accentY, accentColor, label }) {
  const svg = buildSvg({ width, height, gradientAngle, accentX, accentY, accentColor, label });
  const buffer = Buffer.from(svg);
  const dest = resolve(PUBLIC_IMAGES, `${name}.${ext}`);
  const pipeline = sharp(buffer);
  if (ext === 'jpg' || ext === 'jpeg') {
    await pipeline.jpeg({ quality: 82, mozjpeg: true }).toFile(dest);
  } else if (ext === 'png') {
    await pipeline.png({ compressionLevel: 9 }).toFile(dest);
  } else {
    throw new Error(`Unsupported extension: ${ext}`);
  }
  console.log(`  ✓ ${name}.${ext} (${width}×${height})`);
}

const watermark = 'Lumina · 灵境 · placeholder';

const TARGETS = [
  // Hero — broad aurora landscape feel
  {
    name: 'hero-fallback',
    width: 1920,
    height: 1080,
    ext: 'png',
    gradientAngle: 110,
    accentX: 70,
    accentY: 35,
    accentColor: '#b197fc',
    label: watermark,
  },
  // Founder — vertical portrait, warmer/golder
  {
    name: 'founder',
    width: 1200,
    height: 1500,
    ext: 'jpg',
    gradientAngle: 135,
    accentX: 40,
    accentY: 30,
    accentColor: '#d4b27d',
    label: watermark,
  },
  // Interior space frames — vary gradient angle + accent position
  {
    name: 'space-1',
    width: 1200,
    height: 1600,
    ext: 'jpg',
    gradientAngle: 120,
    accentX: 28,
    accentY: 22,
    accentColor: '#b197fc',
    label: watermark,
  },
  {
    name: 'space-2',
    width: 1200,
    height: 1600,
    ext: 'jpg',
    gradientAngle: 200,
    accentX: 72,
    accentY: 30,
    accentColor: '#d4b27d',
    label: watermark,
  },
  {
    name: 'space-3',
    width: 1200,
    height: 1600,
    ext: 'jpg',
    gradientAngle: 80,
    accentX: 30,
    accentY: 70,
    accentColor: '#8cd6cb',
    label: watermark,
  },
  {
    name: 'space-4',
    width: 1200,
    height: 1600,
    ext: 'jpg',
    gradientAngle: 160,
    accentX: 70,
    accentY: 80,
    accentColor: '#b5915c',
    label: watermark,
  },
];

console.log(`Writing placeholders to ${PUBLIC_IMAGES}`);
for (const target of TARGETS) {
  await render(target);
}
console.log('Done.');
