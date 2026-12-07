// 程序化 SEO 落地页：en/zh/ja × 每条 spec。暗房工作台布局。
import { SPECS, getSpec, specLabel } from "@/lib/specs";
import IdPhotoEditor from "@/components/IdPhotoEditor";
import Link from "next/link";
import type { Metadata } from "next";

const LANGS = ["en", "zh", "ja"] as const;
type L = (typeof LANGS)[number];

const TAG: Record<L, string> = { en: "en", zh: "zh-CN", ja: "ja-JP" };

const PAGE_COPY: Record<L, {
  size: string; fileSize: string; format: string; background: string;
  pixels: string; kilobytes: string; imageType: string; color: string;
  allSpecs: string; notFound: string; back: string;
}> = {
  en: {
    size: "Size", fileSize: "File size", format: "Format", background: "Background",
    pixels: "pixels", kilobytes: "kilobytes", imageType: "image type", color: "color",
    allSpecs: "← All specs", notFound: "Spec not found", back: "← Back",
  },
  zh: {
    size: "尺寸", fileSize: "文件大小", format: "格式", background: "背景",
    pixels: "像素", kilobytes: "千字节", imageType: "图片格式", color: "颜色",
    allSpecs: "← 全部规格", notFound: "规格不存在", back: "← 返回",
  },
  ja: {
    size: "サイズ", fileSize: "ファイルサイズ", format: "形式", background: "背景",
    pixels: "ピクセル", kilobytes: "キロバイト", imageType: "画像形式", color: "色",
    allSpecs: "← すべての規格", notFound: "規格が見つかりません", back: "← 戻る",
  },
};

function jsonLd(spec: ReturnType<typeof getSpec>, lang: L) {
  if (!spec) return null;
  const wa = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: `${specLabel(spec, lang)} Photo Generator`,
    applicationCategory: "MultimediaApplication",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `${specLabel(spec, lang)} photo requirements?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `Size ${spec.min_dim[0]}x${spec.min_dim[1]}–${spec.max_dim[0]}x${spec.max_dim[1]}px, ${spec.format}, ${spec.bg} background${spec.max_kb ? `, ≤${spec.max_kb}KB` : ""}.`,
        },
      },
    ],
  };
  return { wa, faq };
}

export function generateStaticParams() {
  return LANGS.flatMap((lang) => SPECS.map((spec) => ({ lang, specId: spec.id })));
}

export function generateMetadata({
  params,
}: {
  params: { lang: string; specId: string };
}): Metadata {
  const spec = getSpec(params.specId);
  if (!spec) return { title: "Not found" };
  const lang = params.lang as L;
  const links: { [k: string]: string } = {};
  LANGS.forEach((l) => {
    links[TAG[l]] = `/${l}/specs/${spec.id}`;
  });
  return {
    title: `${specLabel(spec, lang)} Photo — Free AI Darkroom`,
    description: `Free ${specLabel(spec, lang)} photo: AI background removal, color switch, KB-precise compression, compliance check.`,
    alternates: { languages: links },
  };
}

export default function SpecPage({
  params,
}: {
  params: { lang: string; specId: string };
}) {
  const lang = params.lang as L;
  const spec = getSpec(params.specId);
  if (!spec) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-2xl text-fog-dim mb-4">{PAGE_COPY[lang]?.notFound ?? "Spec not found"}</div>
          <Link href={`/${lang}`} className="btn-ghost">{PAGE_COPY[lang]?.back ?? "← Back"}</Link>
        </div>
      </main>
    );
  }
  const { wa, faq } = jsonLd(spec, lang)!;
  const kb =
    spec.min_kb != null && spec.max_kb != null
      ? `${spec.min_kb}–${spec.max_kb}`
      : spec.max_kb
        ? `≤ ${spec.max_kb}`
        : spec.kb_user_fill
          ? "Custom"
          : "No limit";

  return (
    <main lang={lang} className="relative min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(wa) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />

      {/* 顶部 */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-5 border-b border-ink-line">
        <Link href={`/${lang}`} className="flex items-center gap-3 hover:opacity-80">
          <span className="text-accent">←</span>
          <span className="font-mono text-sm tracking-widest text-fog-dim">IDPHOTOAI</span>
        </Link>
        <div className="flex items-center gap-6 text-sm text-fog-dim">
          {LANGS.map((l) => (
            <Link
              key={l}
              href={`/${l}/specs/${spec.id}`}
              className={l === lang ? "text-accent" : "hover:text-accent"}
            >
              {l === "en" ? "EN" : l === "zh" ? "中文" : "日本語"}
            </Link>
          ))}
        </div>
      </nav>

      {/* 规格头部 */}
      <section className="relative z-10 px-8 pt-12 pb-8 max-w-7xl mx-auto">
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2 mb-4">
          <span className="font-mono text-xs text-accent uppercase tracking-widest bg-accent/10 px-2 py-1 rounded">
            {spec.country || spec.category}
          </span>
          <h1 className="font-display text-display">{specLabel(spec, lang)}</h1>
        </div>
        {spec.notes && (
          <p className="text-fog-dim max-w-2xl leading-relaxed">{spec.notes}</p>
        )}

        {/* 规格数据 — 暗房"参数表" */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-px bg-ink-line border border-ink-line rounded-md overflow-hidden">
          <div className="bg-ink-soft px-5 py-4">
            <div className="text-xs text-fog-mute uppercase tracking-wider mb-1">{PAGE_COPY[lang].size}</div>
            <div className="mono-data text-lg">
              {spec.min_dim[0]}×{spec.min_dim[1]}
              {spec.min_dim[0] !== spec.max_dim[0] && (
                <span className="text-fog-mute"> – {spec.max_dim[0]}×{spec.max_dim[1]}</span>
              )}
            </div>
            <div className="text-xs text-fog-mute mt-0.5">{PAGE_COPY[lang].pixels}</div>
          </div>
          <div className="bg-ink-soft px-5 py-4">
            <div className="text-xs text-fog-mute uppercase tracking-wider mb-1">{PAGE_COPY[lang].fileSize}</div>
            <div className="mono-data text-lg">{kb}</div>
            <div className="text-xs text-fog-mute mt-0.5">{PAGE_COPY[lang].kilobytes}</div>
          </div>
          <div className="bg-ink-soft px-5 py-4">
            <div className="text-xs text-fog-mute uppercase tracking-wider mb-1">{PAGE_COPY[lang].format}</div>
            <div className="mono-data text-lg">{spec.format}</div>
            <div className="text-xs text-fog-mute mt-0.5">{PAGE_COPY[lang].imageType}</div>
          </div>
          <div className="bg-ink-soft px-5 py-4">
            <div className="text-xs text-fog-mute uppercase tracking-wider mb-1">{PAGE_COPY[lang].background}</div>
            <div className="mono-data text-lg capitalize">{spec.bg}</div>
            <div className="text-xs text-fog-mute mt-0.5">{PAGE_COPY[lang].color}</div>
          </div>
        </div>
      </section>

      {/* 编辑器 — 核心 */}
      <section className="relative z-10 px-8 pb-24 max-w-7xl mx-auto">
        <IdPhotoEditor defaultSpecId={spec.id} lang={lang} />
      </section>

      {/* Footer */}
      <footer className="relative z-10 px-8 py-8 border-t border-ink-line">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs text-fog-mute font-mono">
          <Link href={`/${lang}`} className="hover:text-accent">{PAGE_COPY[lang].allSpecs}</Link>
          <div>IDPHOTOAI © 2026</div>
        </div>
      </footer>
    </main>
  );
}
