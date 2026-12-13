/**
 * 生成自定义光标：矢量设计（无滤镜、无半透明描边）→ 预渲染 PNG（1x / 1.5x / 2x）。
 *
 * 用法：node tools/build-cursors.mjs
 *
 * 为什么不用 SVG 直接当光标：
 *   1. Chrome/Windows 的光标位图管线对 SVG <filter> 支持不可靠，feDropShadow 会被渲染成
 *      实色暗块，把小尺寸的猫头糊成一团黑。
 *   2. 32px 位图在 125% / 150% / 200% 缩放下会被系统二次放大，细节发虚。
 *   所以这里把阴影烘焙成几何形状（不用滤镜），并按 DPR 预渲染多档 PNG。
 *
 * 产物：public/cursor/*.png、public/cursor.svg、public/cursor-pointer.svg
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = path.join(ROOT, 'public', 'cursor');

/** 设计坐标系固定 32×32，箭头尖端（热点）在 (4, 3)。 */
const VIEW = 32;
const HOTSPOT = { x: 4, y: 3 };

const ARROW = 'M4 3 L4 24.5 L9.6 19 L13.2 27.6 L17 26 L13.5 17.6 L21 17.4 Z';

const CAT = `
    <g transform="translate(22 9.6)">
      <path d="M-6.7 -1.7 -8 -8.3 -2.1 -5.1Z" fill="#1b1b22" stroke="#1b1b22" stroke-width="1" stroke-linejoin="round" />
      <path d="M6.7 -1.7 8 -8.3 2.1 -5.1Z" fill="#1b1b22" stroke="#1b1b22" stroke-width="1" stroke-linejoin="round" />
      <circle cx="0" cy="0" r="6.6" fill="#ffffff" stroke="#1b1b22" stroke-width="1.9" />
      <circle cx="-2.4" cy="-0.7" r="1.45" fill="#1b1b22" />
      <circle cx="2.4" cy="-0.7" r="1.45" fill="#1b1b22" />
      <path d="M-1.9 2.4q1.9 1.9 3.8 0" fill="none" stroke="#1b1b22" stroke-width="1.35" stroke-linecap="round" />
    </g>`;

/** 箭头：深色外沿（保证浅色背景可辨）+ 白色描边 + 品牌绿填充，全部不透明。 */
const arrowLayers = (fill) => `
    <path d="${ARROW}" fill="none" stroke="#1b1b22" stroke-width="3.6" stroke-linejoin="round" />
    <path d="${ARROW}" fill="${fill}" stroke="#ffffff" stroke-width="1.9" stroke-linejoin="round" />`;

const buildSvg = (variant, size = VIEW) => {
  const isPointer = variant === 'pointer';
  const body = isPointer
    ? `  <circle cx="11.5" cy="13.5" r="11" fill="#2ec9a5" fill-opacity="0.2" />
  <g>${arrowLayers('#1fb08c')}${CAT}
  </g>`
    : `  <g>${arrowLayers('#2ec9a5')}${CAT}
  </g>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${VIEW} ${VIEW}">
${body}
</svg>
`;
};

const SIZES = [
  { px: 32, scale: 1 },
  { px: 48, scale: 1.5 },
  { px: 64, scale: 2 },
];

fs.mkdirSync(OUT_DIR, { recursive: true });

for (const variant of ['default', 'pointer']) {
  const fileBase = variant === 'default' ? 'cursor' : 'cursor-pointer';

  // 矢量源（32px），保留在 public 根作为设计与兜底
  fs.writeFileSync(path.join(ROOT, 'public', `${fileBase}.svg`), buildSvg(variant));

  for (const { px, scale } of SIZES) {
    const svg = buildSvg(variant, px);
    const out = path.join(OUT_DIR, `${fileBase}-${px}.png`);
    await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(out);
    const hx = Math.round(HOTSPOT.x * scale);
    const hy = Math.round(HOTSPOT.y * scale);
    console.log(`${path.relative(ROOT, out)}  ${px}px  hotspot ${hx} ${hy}`);
  }
}
