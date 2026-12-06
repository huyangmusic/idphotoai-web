import Link from "next/link";
import { SPECS, specLabel } from "@/lib/specs";

const COPY = {
  en: {
    title: "The darkroom for ID photos.",
    sub: "Background removal, color switch, KB-precise compression, compliance diagnosis. Free, no sign-up.",
    cta: "Pick a spec below",
    specsLabel: "SPECIFICATIONS",
  },
  zh: {
    title: "证件照的暗房。",
    sub: "AI 抠图、一键换底色、精准 KB 压缩、合规诊断。永久免费，无需注册。",
    cta: "从下方选择规格开始",
    specsLabel: "规格目录",
  },
  ja: {
    title: "ID 写真の暗室。",
    sub: "背景除去、色変更、KB 圧縮、コンプライアンス診断。永久無料、登録不要。",
    cta: "下の規格から選択",
    specsLabel: "規格一覧",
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
        <Link href="/" className="flex items-center gap-3 hover:opacity-80">
          <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          <span className="font-mono text-sm tracking-widest text-fog-dim">IDPHOTOAI</span>
        </Link>
        <div className="flex items-center gap-6 text-sm text-fog-dim">
          <Link href="/en" className={lang === "en" ? "text-accent" : "hover:text-accent"}>EN</Link>
          <Link href="/zh" className={lang === "zh" ? "text-accent" : "hover:text-accent"}>中文</Link>
          <Link href="/ja" className={lang === "ja" ? "text-accent" : "hover:text-accent"}>日本語</Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative z-10 px-8 pt-20 pb-16 max-w-5xl mx-auto text-center">
        <div className="section-title justify-center mb-6 inline-flex">{c.specsLabel}</div>
        <h1 className="font-display text-display mb-6">{c.title}</h1>
        <p className="text-lg text-fog-dim max-w-2xl mx-auto mb-4 leading-relaxed">{c.sub}</p>
        <p className="text-sm text-accent font-mono">{c.cta} ↓</p>
      </section>

      {/* 规格网格 */}
      <section className="relative z-10 px-8 pb-24 max-w-6xl mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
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
      </section>

      {/* Footer */}
      <footer className="relative z-10 px-8 py-8 border-t border-ink-line">
        <div className="max-w-6xl mx-auto text-center text-xs text-fog-mute font-mono">
          IDPHOTOAI © 2026 · FREE FOREVER · NO ADS · NO SIGN-UP
        </div>
      </footer>
    </main>
  );
}
