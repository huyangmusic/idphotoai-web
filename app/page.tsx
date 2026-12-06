import Link from "next/link";
import { SPECS, specLabel } from "@/lib/specs";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? "http://localhost:8000";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      {/* 顶部导航 */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-6 border-b border-ink-line">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          <span className="font-mono text-sm tracking-widest text-fog-dim">IDPHOTOAI</span>
        </div>
        <div className="flex items-center gap-6 text-sm text-fog-dim">
          <Link href="/en" className="hover:text-accent transition-colors">EN</Link>
          <Link href="/zh" className="hover:text-accent transition-colors">中文</Link>
          <Link href="/ja" className="hover:text-accent transition-colors">日本語</Link>
        </div>
      </nav>

      {/* Hero 区 */}
      <section className="relative z-10 px-8 pt-24 pb-32 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* 左：标题 */}
          <div className="animate-slide-up">
            <div className="section-title mb-6">THE DARKROOM</div>
            <h1 className="font-display text-hero font-medium text-fog mb-8">
              Precision<br />
              ID photos,<br />
              <span className="text-accent italic">developed.</span>
            </h1>
            <p className="text-lg text-fog-dim max-w-md mb-10 leading-relaxed">
              AI-driven background removal, color switch, KB-precise compression, and compliance diagnosis — for 10+ countries' passport, visa & exam photos.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/en" className="btn-primary">
                Enter the darkroom →
              </Link>
              <a href="#specs" className="btn-ghost">
                Browse specs
              </a>
            </div>

            {/* 数据点 */}
            <div className="mt-16 flex gap-10 text-sm">
              <div>
                <div className="mono-data text-2xl font-medium">{SPECS.length}+</div>
                <div className="text-fog-mute mt-1">specifications</div>
              </div>
              <div>
                <div className="mono-data text-2xl font-medium">3</div>
                <div className="text-fog-mute mt-1">languages</div>
              </div>
              <div>
                <div className="mono-data text-2xl font-medium">$0</div>
                <div className="text-fog-mute mt-1">forever free</div>
              </div>
            </div>
          </div>

          {/* 右：装饰 — 暗房"曝光"意象 */}
          <div className="relative h-[500px] hidden lg:block">
            {/* 主卡片 */}
            <div className="absolute top-0 right-12 w-72 aspect-[3/4] card scanline overflow-hidden rotate-3 hover:rotate-0 transition-transform duration-500">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/20 via-transparent to-amber/10" />
              <div className="absolute inset-4 border border-accent/30 rounded-sm" />
              <div className="absolute bottom-6 left-6 font-mono text-xs text-accent/60">
                SPEC · 35×45
              </div>
            </div>
            {/* 副卡片 */}
            <div className="absolute top-24 right-0 w-56 aspect-[3/4] card -rotate-6 hover:rotate-0 transition-transform duration-500">
              <div className="absolute inset-0 bg-gradient-to-tl from-amber/20 to-transparent" />
              <div className="absolute inset-4 border border-amber/30 rounded-sm" />
              <div className="absolute bottom-6 left-6 font-mono text-xs text-amber/60">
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
              <div className="section-title mb-3">SPECIFICATIONS</div>
              <h2 className="font-display text-display">Choose your target</h2>
            </div>
            <div className="text-sm text-fog-mute font-mono">{SPECS.length} specs · 3 languages</div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {SPECS.map((s) => (
              <Link
                key={s.id}
                href={`/en/specs/${s.id}`}
                className="card group p-5 hover:border-accent/50 transition-all duration-200 hover:-translate-y-1"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="font-mono text-xs text-accent/60 uppercase tracking-wider">
                    {s.country || s.category}
                  </div>
                  <div className="text-fog-mute group-hover:text-accent transition-colors">→</div>
                </div>
                <div className="text-fog font-medium mb-2 leading-tight">
                  {specLabel(s)}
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
          <div>API: {API_BASE}</div>
        </div>
      </footer>
    </main>
  );
}
