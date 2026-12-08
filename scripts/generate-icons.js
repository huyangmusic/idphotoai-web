// 生成 apple-icon.png (180x180) 和 og-image.png (1200x630)
// 运行：node scripts/generate-icons.js
const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const OUT_DIR = path.join(__dirname, "..", "app");

// ============ Apple Icon (180x180) ============
const appleSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180" width="180" height="180">
  <rect width="180" height="180" rx="36" fill="#0a0a0f"/>
  <!-- 取景框四角 -->
  <path d="M28 50 L28 34 Q28 28 34 28 L50 28" stroke="#5eead4" stroke-width="6" stroke-linecap="round" fill="none"/>
  <path d="M130 28 L146 28 Q152 28 152 34 L152 50" stroke="#5eead4" stroke-width="6" stroke-linecap="round" fill="none"/>
  <path d="M28 130 L28 146 Q28 152 34 152 L50 152" stroke="#5eead4" stroke-width="6" stroke-linecap="round" fill="none"/>
  <path d="M130 152 L146 152 Q152 152 152 146 L152 130" stroke="#5eead4" stroke-width="6" stroke-linecap="round" fill="none"/>
  <!-- 人像 -->
  <circle cx="90" cy="72" r="18" fill="#fbbf24"/>
  <path d="M50 132 Q50 100 90 100 Q130 100 130 132 Z" fill="#fbbf24"/>
</svg>`;

// ============ OG Image (1200x630) ============
const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
  <defs>
    <radialGradient id="glow1" cx="80%" cy="10%" r="60%">
      <stop offset="0%" stop-color="#5eead4" stop-opacity="0.15"/>
      <stop offset="100%" stop-color="#5eead4" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glow2" cx="20%" cy="90%" r="50%">
      <stop offset="0%" stop-color="#fbbf24" stop-opacity="0.1"/>
      <stop offset="100%" stop-color="#fbbf24" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <!-- 背景 -->
  <rect width="1200" height="630" fill="#0a0a0f"/>
  <rect width="1200" height="630" fill="url(#glow1)"/>
  <rect width="1200" height="630" fill="url(#glow2)"/>

  <!-- Logo (80x80) -->
  <g transform="translate(80,80)">
    <rect width="80" height="80" rx="16" fill="#12121a"/>
    <path d="M16 30 L16 20 Q16 16 20 16 L30 16" stroke="#5eead4" stroke-width="3" stroke-linecap="round" fill="none"/>
    <path d="M50 16 L60 16 Q64 16 64 20 L64 30" stroke="#5eead4" stroke-width="3" stroke-linecap="round" fill="none"/>
    <path d="M16 50 L16 60 Q16 64 20 64 L30 64" stroke="#5eead4" stroke-width="3" stroke-linecap="round" fill="none"/>
    <path d="M50 64 L60 64 Q64 64 64 60 L64 50" stroke="#5eead4" stroke-width="3" stroke-linecap="round" fill="none"/>
    <circle cx="40" cy="32" r="8" fill="#fbbf24"/>
    <path d="M22 58 Q22 44 40 44 Q58 44 58 58 Z" fill="#fbbf24"/>
  </g>

  <!-- 字标 -->
  <text x="184" y="132" font-family="system-ui, -apple-system, sans-serif" font-size="36" font-weight="600" fill="#e7e5e4">IDPhoto<tspan fill="#5eead4">AI</tspan></text>

  <!-- 主标题 -->
  <text x="80" y="270" font-family="Georgia, 'Times New Roman', serif" font-size="88" font-weight="700" fill="#e7e5e4" letter-spacing="-2">Precision ID photos,</text>
  <text x="80" y="370" font-family="Georgia, 'Times New Roman', serif" font-size="88" font-weight="700" fill="#5eead4" letter-spacing="-2" font-style="italic">developed.</text>

  <!-- 副标题 -->
  <text x="80" y="450" font-family="system-ui, -apple-system, sans-serif" font-size="28" fill="#a8a29e">AI-powered passport &amp; visa photos. 13 countries. Background removal,</text>
  <text x="80" y="490" font-family="system-ui, -apple-system, sans-serif" font-size="28" fill="#a8a29e">KB compression, compliance check. Free, no sign-up.</text>

  <!-- 底部分隔线 -->
  <line x1="80" y1="560" x2="1120" y2="560" stroke="#262633" stroke-width="1"/>

  <!-- 左下：域名 -->
  <text x="80" y="600" font-family="'Courier New', monospace" font-size="22" fill="#78716c">idphotoai.app</text>

  <!-- 右下：特性标签 -->
  <g transform="translate(880,580)" font-family="system-ui, sans-serif" font-size="18" fill="#5eead4">
    <text x="0" y="20">✓ No sign-up</text>
    <text x="120" y="20">✓ Private</text>
    <text x="220" y="20">✓ Free</text>
  </g>
</svg>`;

async function main() {
  console.log("Generating apple-icon.png...");
  await sharp(Buffer.from(appleSvg))
    .png()
    .toFile(path.join(OUT_DIR, "apple-icon.png"));

  console.log("Generating og-image.png...");
  await sharp(Buffer.from(ogSvg))
    .png()
    .toFile(path.join(OUT_DIR, "..", "public", "og-image.png"));

  console.log("Done! Files:");
  console.log("  - app/apple-icon.png (180x180)");
  console.log("  - public/og-image.png (1200x630)");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
