import Link from "next/link";
import { SPECS, specLabel } from "@/lib/specs";

const COPY = {
  en: {
    heroTag: "THE DARKROOM",
    title: "Precision ID photos,",
    titleAccent: "developed.",
    sub: "AI-driven background removal, color switch, KB-precise compression, and compliance diagnosis — for 10+ countries' passport, visa & exam photos.",
    ctaPrimary: "Enter the darkroom →",
    ctaSecondary: "Browse specs",
    stats: {
      specs: "specifications",
      languages: "languages",
      price: "forever free",
    },
    specsTitle: "Choose your target",
    specsLabel: "SPECIFICATIONS",
    example: {
      before: "Original",
      after: "Developed",
      spec: "US Passport",
      size: "2×2 inch · 600×600px",
    },
  },
  zh: {
    heroTag: "暗房",
    title: "精准证件照，",
    titleAccent: "显影而成。",
    sub: "AI 抠图、一键换底色、精准 KB 压缩、合规诊断——支持 10+ 国家护照、签证、考试照片。",
    ctaPrimary: "进入暗房 →",
    ctaSecondary: "浏览规格",
    stats: {
      specs: "规格",
      languages: "语言",
      price: "永久免费",
    },
    specsTitle: "选择目标规格",
    specsLabel: "规格目录",
    example: {
      before: "原片",
      after: "显影",
      spec: "美国护照",
      size: "2×2 英寸 · 600×600px",
    },
  },
  ja: {
    heroTag: "暗室",
    title: "精密な ID 写真、",
    titleAccent: "現像。",
    sub: "AI 背景除去、色変更、KB 圧縮、コンプライアンス診断——10+ ヶ国のパスポート、ビザ、試験写真に対応。",
    ctaPrimary: "暗室に入る →",
    ctaSecondary: "規格を見る",
    stats: {
      specs: "規格",
      languages: "言語",
      price: "永久無料",
    },
    specsTitle: "目標規格を選択",
    specsLabel: "規格一覧",
    example: {
      before: "元画像",
      after: "現像済み",
      spec: "米国パスポート",
      size: "2×2 インチ · 600×600px",
    },
  },
} as const;

type L = keyof typeof COPY;

export default function LangIndex({ params }: { params: { lang: string } }) {
  const lang = (["en", "zh", "ja"].includes(params.lang) ? params.lang : "en") as L;
  const c = COPY[lang];

  return (
    <main lang={lang} className="relative min-h-screen">
      {/* 顶部 */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-6 border-b border-ink-line">
        <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <img src="/logo.svg" alt="IDPhotoAI" className="h-7" />
        </Link>
        <div className="flex items-center gap-6 text-sm text-fog-dim">
          <Link href="/en" className={lang === "en" ? "text-accent" : "hover:text-accent"}>EN</Link>
          <Link href="/zh" className={lang === "zh" ? "text-accent" : "hover:text-accent"}>中文</Link>
          <Link href="/ja" className={lang === "ja" ? "text-accent" : "hover:text-accent"}>日本語</Link>
        </div>
      </nav>

      {/* Hero 区 */}
      <section className="relative z-10 px-8 pt-24 pb-32 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* 左：标题 */}
          <div className="animate-slide-up">
            <div className="section-title mb-6">{c.heroTag}</div>
            <h1 className="font-display text-hero font-medium text-fog mb-8">
              {c.title}<br />
              <span className="text-accent italic">{c.titleAccent}</span>
            </h1>
            <p className="text-lg text-fog-dim max-w-md mb-10 leading-relaxed">
              {c.sub}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="#specs" className="btn-primary">
                {c.ctaPrimary}
              </Link>
              <a href="#specs" className="btn-ghost">
                {c.ctaSecondary}
              </a>
            </div>

            {/* 数据点 */}
            <div className="mt-16 flex gap-10 text-sm">
              <div>
                <div className="mono-data text-2xl font-medium">{SPECS.length}+</div>
                <div className="text-fog-mute mt-1">{c.stats.specs}</div>
              </div>
              <div>
                <div className="mono-data text-2xl font-medium">3</div>
                <div className="text-fog-mute mt-1">{c.stats.languages}</div>
              </div>
              <div>
                <div className="mono-data text-2xl font-medium">$0</div>
                <div className="text-fog-mute mt-1">{c.stats.price}</div>
              </div>
            </div>
          </div>

          {/* 右：示例照片对比（手机端堆叠到下方） */}
          <div className="relative h-[400px] lg:h-[500px] mt-12 lg:mt-0">
            {/* 主卡片：处理后示例 */}
            <div className="absolute top-0 right-8 lg:right-12 w-56 lg:w-72 aspect-[3/4] card scanline overflow-hidden rotate-3 hover:rotate-0 transition-transform duration-500 group">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/20 via-transparent to-amber/10" />
              <img
                src="/examples/processed.png"
                alt={c.example.after}
                className="absolute inset-4 w-[calc(100%-2rem)] h-[calc(100%-2rem)] object-cover rounded-sm border border-accent/30"
              />
              <div className="absolute top-4 left-4 font-mono text-xs text-accent/60 bg-ink/80 px-2 py-1 rounded z-10">
                {c.example.after}
              </div>
              <div className="absolute bottom-6 left-6 font-mono text-xs text-accent/60 z-10">
                {c.example.spec} · {c.example.size}
              </div>
            </div>

            {/* 副卡片：原片示例 */}
            <div className="absolute top-16 lg:top-24 right-0 w-40 lg:w-56 aspect-[3/4] card -rotate-6 hover:rotate-0 transition-transform duration-500">
              <div className="absolute inset-0 bg-gradient-to-tl from-amber/20 to-transparent" />
              <img
                src="/examples/original.png"
                alt={c.example.before}
                className="absolute inset-4 w-[calc(100%-2rem)] h-[calc(100%-2rem)] object-cover rounded-sm border border-amber/30"
              />
              <div className="absolute top-4 left-4 font-mono text-xs text-amber/60 bg-ink/80 px-2 py-1 rounded z-10">
                {c.example.before}
              </div>
              <div className="absolute bottom-6 left-6 font-mono text-xs text-amber/60 z-10">
                ≤ 30 KB
              </div>
            </div>

            {/* 装饰十字 */}
            <div className="absolute -top-4 left-12 text-accent/40 font-mono text-2xl">+</div>
            <div className="absolute bottom-0 right-32 text-amber/40 font-mono text-2xl">+</div>
          </div>
        </div>
      </section>

      {/* 规格选择区 */}
      <section id="specs" className="relative z-10 px-8 py-24 border-t border-ink-line">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-baseline justify-between mb-12">
            <div>
              <div className="section-title mb-3">{c.specsLabel}</div>
              <h2 className="font-display text-display">{c.specsTitle}</h2>
            </div>
            <div className="text-sm text-fog-mute font-mono">{SPECS.length} specs · 3 languages</div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {SPECS.map((s) => (
              <Link
                key={s.id}
                href={`/${lang}/specs/${s.id}`}
                className="card group p-5 hover:border-accent/50 transition-all duration-200 hover:-translate-y-1"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="font-mono text-xs text-accent/60 uppercase tracking-wider">
                    {s.country || s.category}
                  </div>
                  <div className="text-fog-mute group-hover:text-accent transition-colors">→</div>
                </div>
                <div className="text-fog font-medium mb-2 leading-tight">
                  {specLabel(s, lang)}
                </div>
                <div className="font-mono text-xs text-fog-mute">
                  {s.max_dim[0]}×{s.max_dim[1]}px
                  {s.max_kb && <span className="ml-2">≤ {s.max_kb}KB</span>}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 px-8 py-12 border-t border-ink-line">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs text-fog-mute font-mono">
          <div>IDPHOTOAI © 2026 · FREE FOREVER · NO ADS · NO SIGN-UP</div>
        </div>
      </footer>
    </main>
  );
}
