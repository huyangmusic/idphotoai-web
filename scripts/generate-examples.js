// 生成首页示例照片（原片 + 处理后）
const sharp = require("sharp");
const path = require("path");

const OUT_DIR = path.join(__dirname, "..", "public", "examples");

// 原片示例（复杂背景）
const originalSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400" width="300" height="400">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#2a3f5f"/>
      <stop offset="50%" stop-color="#1a2a3f"/>
      <stop offset="100%" stop-color="#0f1a2a"/>
    </linearGradient>
  </defs>
  <!-- 复杂背景 -->
  <rect width="300" height="400" fill="url(#bg)"/>
  <!-- 背景杂物 -->
  <rect x="20" y="50" width="60" height="80" fill="#3a4a5a" opacity="0.5"/>
  <rect x="220" y="100" width="50" height="60" fill="#4a3a2a" opacity="0.4"/>
  <circle cx="80" cy="300" r="40" fill="#2a3a4a" opacity="0.3"/>
  <!-- 人像 -->
  <circle cx="150" cy="140" r="50" fill="#d4a574"/>
  <path d="M100 280 Q100 200 150 200 Q200 200 200 280 Z" fill="#e8e8e8"/>
  <!-- 衣服细节 -->
  <path d="M120 280 L130 250 L140 280" fill="#c0c0c0"/>
  <path d="M160 280 L170 250 L180 280" fill="#c0c0c0"/>
  <!-- 面部特征 -->
  <circle cx="135" cy="135" r="5" fill="#2a2a2a"/>
  <circle cx="165" cy="135" r="5" fill="#2a2a2a"/>
  <path d="M145 155 Q150 160 155 155" stroke="#2a2a2a" stroke-width="2" fill="none"/>
</svg>`;

// 处理后示例（纯色背景）
const processedSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400" width="300" height="400">
  <!-- 纯白背景 -->
  <rect width="300" height="400" fill="#ffffff"/>
  <!-- 人像 -->
  <circle cx="150" cy="140" r="50" fill="#d4a574"/>
  <path d="M100 280 Q100 200 150 200 Q200 200 200 280 Z" fill="#e8e8e8"/>
  <!-- 衣服细节 -->
  <path d="M120 280 L130 250 L140 280" fill="#c0c0c0"/>
  <path d="M160 280 L170 250 L180 280" fill="#c0c0c0"/>
  <!-- 面部特征 -->
  <circle cx="135" cy="135" r="5" fill="#2a2a2a"/>
  <circle cx="165" cy="135" r="5" fill="#2a2a2a"/>
  <path d="M145 155 Q150 160 155 155" stroke="#2a2a2a" stroke-width="2" fill="none"/>
</svg>`;

async function main() {
  console.log("Generating example photos...");

  await sharp(Buffer.from(originalSvg))
    .png()
    .toFile(path.join(OUT_DIR, "original.png"));

  await sharp(Buffer.from(processedSvg))
    .png()
    .toFile(path.join(OUT_DIR, "processed.png"));

  console.log("Done! Files:");
  console.log("  - public/examples/original.png");
  console.log("  - public/examples/processed.png");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
