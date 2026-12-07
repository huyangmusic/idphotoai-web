"use client";

// 暗房工作台：上传 → 处理 → 调整 → 导出（步骤化）
// 左：预览舞台（原图/成品对比）
// 右：工具面板（背景色、压缩、合规、导出）
import { useRef, useState } from "react";
import { getSpec, SPECS, specLabel, type Spec } from "@/lib/specs";
import { compositeBackground } from "@/lib/privacy-engine";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? "http://localhost:8000";

type Lang = "en" | "zh" | "ja";

const COPY = {
  en: {
    step1: "01 / Target spec",
    step2: "02 / Develop",
    step3: "03 / Background",
    step4: "04 / Verify",
    step5: "05 / Export",
    dropHere: "Drop photo here",
    formats: "JPG · PNG · HEIC · AVIF",
    orClick: "or click to browse",
    selectSpec: "— Select specification —",
    runAI: "Run AI development",
    developing: "Developing…",
    privacyLabel: "Privacy mode",
    privacyDesc: "composite locally in browser, photo never leaves your device",
    reComposite: "Re-composite locally",
    selectedBg: "Selected:",
    kbCompression: "KB compression",
    complianceCheck: "Compliance check",
    pass: "PASS",
    issues: (n: number) => `${n} issues`,
    downloadPhoto: "Download photo",
    printSheet: "Print sheet (10 copies)",
    deleteMy: "Delete my photos",
    replace: "Replace photo",
    original: "Original",
    developed: "Developed",
    imgLoadFail: "Image preview failed — format may not be supported by your browser (try JPG/PNG)",
    backendDown: "Please ensure backend :8200 and infer :8100 are running",
    needMatte: "Local composite requires running 'Develop' first to get the matte",
    layoutFail: "Layout failed",
    inferOffline: "infer offline",
    error: "Error",
  },
  zh: {
    step1: "01 / 目标规格",
    step2: "02 / 显影",
    step3: "03 / 背景色",
    step4: "04 / 校验",
    step5: "05 / 导出",
    dropHere: "把照片拖到这里",
    formats: "JPG · PNG · HEIC · AVIF",
    orClick: "或点击选择文件",
    selectSpec: "— 选择证件规格 —",
    runAI: "开始 AI 显影",
    developing: "显影中…",
    privacyLabel: "隐私模式",
    privacyDesc: "在浏览器本地合成，照片不离开你的设备",
    reComposite: "本地重新合成",
    selectedBg: "已选：",
    kbCompression: "KB 压缩",
    complianceCheck: "合规检测",
    pass: "通过",
    issues: (n: number) => `${n} 项问题`,
    downloadPhoto: "下载证件照",
    printSheet: "打印排版（10 张）",
    deleteMy: "删除我的照片",
    replace: "更换照片",
    original: "原图",
    developed: "成品",
    imgLoadFail: "预览失败 — 浏览器可能不支持此格式（建议用 JPG/PNG）",
    backendDown: "请确认后端 :8200 与 infer :8100 已启动",
    needMatte: "本地合成需要先点一次「显影」拿到 matte",
    layoutFail: "拼版失败",
    inferOffline: "infer 服务离线",
    error: "错误",
  },
  ja: {
    step1: "01 / 規格",
    step2: "02 / 現像",
    step3: "03 / 背景色",
    step4: "04 / 検証",
    step5: "05 / 出力",
    dropHere: "写真をここにドロップ",
    formats: "JPG · PNG · HEIC · AVIF",
    orClick: "またはクリックして選択",
    selectSpec: "— 規格を選択 —",
    runAI: "AI 現像を開始",
    developing: "現像中…",
    privacyLabel: "プライバシーモード",
    privacyDesc: "ブラウザ内で合成、写真は外部に送信されません",
    reComposite: "ローカル再合成",
    selectedBg: "選択中：",
    kbCompression: "KB 圧縮",
    complianceCheck: "合规チェック",
    pass: "合格",
    issues: (n: number) => `${n} 件の問題`,
    downloadPhoto: "写真をダウンロード",
    printSheet: "プリント用レイアウト（10 枚）",
    deleteMy: "写真を削除",
    replace: "写真を変更",
    original: "元画像",
    developed: "仕上がり",
    imgLoadFail: "プレビュー失敗 — ブラウザが形式に未対応の可能性（JPG/PNG をお試しください）",
    backendDown: "バックエンド :8200 と infer :8100 が起動しているか確認してください",
    needMatte: "ローカル合成には先に「現像」で matte を取得してください",
    layoutFail: "レイアウト失敗",
    inferOffline: "infer オフライン",
    error: "エラー",
  },
} as const;

// 背景色（真实色块 + 名称）
const BG_OPTIONS = [
  { id: "white", label: "White", hex: "#ffffff" },
  { id: "blue", label: "Blue", hex: "#438edb" },
  { id: "red", label: "Red", hex: "#d0413e" },
  { id: "grey", label: "Grey", hex: "#bfbfbf" },
] as const;

type Issue = { item: string; severity: string; hint: string };

function post(path: string, body: unknown) {
  return fetch(`${API_BASE}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  }).then((r) => r.json());
}

function dataUrlToB64(d: string) {
  return d.split(",")[1];
}

export default function IdPhotoEditor({
  defaultSpecId,
  lang = "en",
}: {
  defaultSpecId?: string;
  lang?: Lang;
}) {
  const t = COPY[lang] ?? COPY.en;
  const fileRef = useRef<HTMLInputElement>(null);
  const [spec, setSpec] = useState<Spec | undefined>(
    defaultSpecId ? getSpec(defaultSpecId) : undefined,
  );
  const [origDataUrl, setOrigDataUrl] = useState<string | null>(null);
  const [matteDataUrl, setMatteDataUrl] = useState<string | null>(null);
  const [processed, setProcessed] = useState<string | null>(null);
  const [bg, setBg] = useState<string>("white");
  const [privacy, setPrivacy] = useState(false);
  const [kb, setKb] = useState<{ used_kb?: number; hint?: string; ok?: boolean }>({});
  const [issues, setIssues] = useState<Issue[] | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [previewMode, setPreviewMode] = useState<"original" | "processed">("original");
  const [imgError, setImgError] = useState(false);

  async function onFile(f: File) {
    setErr(null);
    setImgError(false);
    const reader = new FileReader();
    reader.onload = () => {
      const d = reader.result as string;
      setOrigDataUrl(d);
      setMatteDataUrl(null);
      setProcessed(null);
      setKb({});
      setIssues(null);
      setPreviewMode("original"); // 上传后立即显示原图
    };
    reader.onerror = () => {
      setErr(`FileReader error: ${reader.error?.message ?? "unknown"}`);
    };
    reader.readAsDataURL(f);
  }

  async function runProcess() {
    if (!origDataUrl) return;
    setBusy(true);
    setErr(null);
    try {
      const r = await post("/api/process", {
        image_b64: dataUrlToB64(origDataUrl),
        bg,
        align: true,
      });
      if (!r.ok) throw new Error(r.error ?? "process failed");
      setProcessed(`data:image/png;base64,${r.processed_b64}`);
      if (r.matte_b64) setMatteDataUrl(`data:image/png;base64,${r.matte_b64}`);
      setPreviewMode("processed");
    } catch (e) {
      setErr((e as Error).message + " — 请确认后端 :8200 与 infer :8100 已启动");
    }
    setBusy(false);
  }

  async function runLocalComposite() {
    if (!origDataUrl || !matteDataUrl) {
      setErr("本地合成需要先点一次「处理」拿到 matte");
      return;
    }
    setBusy(true);
    const out = await compositeBackground(
      await loadImage(origDataUrl),
      matteDataUrl,
      bg,
    );
    setProcessed(out);
    setPreviewMode("processed");
    setBusy(false);
  }

  async function runCompress() {
    if (!processed || !spec) return;
    setBusy(true);
    const r = await post("/api/compress", {
      image_b64: dataUrlToB64(processed),
      spec_id: spec.id,
      bg,
    });
    setKb({ used_kb: r.used_kb, hint: r.hint, ok: r.ok });
    setBusy(false);
  }

  async function runCompliance() {
    if (!processed || !spec) return;
    setBusy(true);
    const r = await post("/api/compliance", {
      image_b64: dataUrlToB64(processed),
      spec_id: spec.id,
      lang: "en",
    });
    setIssues(r.ok ? r.issues : [{ item: "error", severity: "error", hint: r.error }]);
    setBusy(false);
  }

  async function deletePhotos() {
    setOrigDataUrl(null);
    setMatteDataUrl(null);
    setProcessed(null);
    setIssues(null);
    setKb({});
  }

  async function printSheet() {
    if (!processed) return;
    setBusy(true);
    const r = await post("/api/layout", {
      image_b64: dataUrlToB64(processed),
      copies: 10,
    });
    setBusy(false);
    if (r.ok) download(`data:image/png;base64,${r.png_b64}`, "photo-sheet.png");
    else setErr("拼版失败：" + (r.error ?? "infer offline"));
  }

  const passed = issues?.every((i) => i.severity !== "error") ?? null;
  // 显示图：processed 优先，未处理时 fallback 到 origDataUrl
  const displayImg = previewMode === "processed" && processed ? processed : origDataUrl;

  return (
    <div className="grid lg:grid-cols-[1fr_380px] gap-6">
      {/* 左：预览舞台 */}
      <div className="card relative aspect-[3/4] lg:aspect-auto lg:min-h-[600px] flex items-center justify-center overflow-hidden scanline">
        {!origDataUrl ? (
          // 上传区
          <button
            onClick={() => fileRef.current?.click()}
            className="dropzone absolute inset-6 flex flex-col items-center justify-center gap-4 text-fog-mute hover:text-accent transition-colors group"
          >
            <div className="w-16 h-16 rounded-full border-2 border-current flex items-center justify-center group-hover:scale-110 transition-transform">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
              </svg>
            </div>
            <div className="text-center">
              <div className="text-base font-medium text-fog">{t.dropHere}</div>
              <div className="text-xs mt-2 font-mono">{t.formats}</div>
            </div>
            <div className="text-xs">{t.orClick}</div>
          </button>
        ) : (
          <>
            {/* 预览图 */}
            {displayImg && !imgError && (
              <img
                src={displayImg}
                alt="preview"
                className="max-w-full max-h-full object-contain"
                onError={() => setImgError(true)}
              />
            )}
            {imgError && (
              <div className="text-center px-6 max-w-xs">
                <div className="text-amber text-sm leading-relaxed">{t.imgLoadFail}</div>
              </div>
            )}

            {/* 切换原图/成品 */}
            {processed && (
              <div className="absolute top-4 left-4 flex gap-1 bg-ink/80 backdrop-blur border border-ink-line rounded-md p-1">
                <button
                  onClick={() => setPreviewMode("original")}
                  className={`px-3 py-1.5 text-xs rounded transition-colors ${
                    previewMode === "original"
                      ? "bg-accent text-ink font-medium"
                      : "text-fog-dim hover:text-fog"
                  }`}
                >
                  {t.original}
                </button>
                <button
                  onClick={() => setPreviewMode("processed")}
                  className={`px-3 py-1.5 text-xs rounded transition-colors ${
                    previewMode === "processed"
                      ? "bg-accent text-ink font-medium"
                      : "text-fog-dim hover:text-fog"
                  }`}
                >
                  {t.developed}
                </button>
              </div>
            )}

            {/* 替换按钮 */}
            <button
              onClick={() => fileRef.current?.click()}
              className="absolute bottom-4 right-4 btn-ghost text-xs"
            >
              {t.replace}
            </button>
          </>
        )}

        {/* 处理中遮罩 */}
        {busy && (
          <div className="absolute inset-0 bg-ink/80 backdrop-blur-sm flex items-center justify-center z-20">
            <div className="text-center">
              <div className="w-12 h-12 border-2 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-4" />
              <div className="text-accent font-mono text-sm tracking-widest">DEVELOPING…</div>
            </div>
          </div>
        )}
      </div>

      {/* 右：工具面板 */}
      <div className="space-y-5">
        {/* 步骤 1：规格 */}
        <section className="card p-5">
          <div className="section-title mb-4">{t.step1}</div>
          <select
            className="input"
            value={spec?.id ?? ""}
            onChange={(e) => setSpec(getSpec(e.target.value))}
          >
            <option value="">{t.selectSpec}</option>
            {SPECS.map((s) => (
              <option key={s.id} value={s.id}>
                {specLabel(s, lang)}
              </option>
            ))}
          </select>
          {spec && (
            <div className="mt-3 font-mono text-xs text-fog-mute space-y-1">
              <div>{spec.max_dim[0]}×{spec.max_dim[1]}px</div>
              {spec.max_kb && <div>≤ {spec.max_kb} KB</div>}
              <div className="capitalize">{spec.format} · {spec.bg} bg</div>
            </div>
          )}
        </section>

        {/* 步骤 2：处理 */}
        <section className="card p-5">
          <div className="section-title mb-4">{t.step2}</div>
          <button
            onClick={runProcess}
            disabled={!origDataUrl || busy}
            className="btn-primary w-full"
          >
            {busy ? t.developing : t.runAI}
          </button>
          <label className="mt-3 flex items-start gap-2 text-xs text-fog-dim cursor-pointer">
            <input
              type="checkbox"
              checked={privacy}
              onChange={(e) => setPrivacy(e.target.checked)}
              className="mt-0.5 accent-accent"
            />
            <span>
              <span className="text-fog">{t.privacyLabel}</span> — {t.privacyDesc}
            </span>
          </label>
          {privacy && matteDataUrl && (
            <button onClick={runLocalComposite} disabled={busy} className="btn-ghost w-full mt-3 text-xs">
              {t.reComposite}
            </button>
          )}
        </section>

        {/* 步骤 3：背景色 */}
        <section className="card p-5">
          <div className="section-title mb-4">{t.step3}</div>
          <div className="flex gap-3">
            {BG_OPTIONS.map((b) => (
              <button
                key={b.id}
                onClick={() => setBg(b.id)}
                className="swatch"
                data-active={bg === b.id}
                style={{ backgroundColor: b.hex }}
                title={b.label}
                aria-label={b.label}
              />
            ))}
          </div>
          <div className="mt-3 text-xs text-fog-mute font-mono capitalize">
            {t.selectedBg} <span className="text-accent">{bg}</span>
          </div>
        </section>

        {/* 步骤 4：压缩 & 合规 */}
        <section className="card p-5 space-y-3">
          <div className="section-title mb-4">{t.step4}</div>
          <button
            onClick={runCompress}
            disabled={!processed || !spec || busy}
            className="btn-ghost w-full justify-between"
          >
            <span>{t.kbCompression}</span>
            {kb.used_kb != null && (
              <span className={`font-mono ${kb.ok ? "text-accent" : "text-amber"}`}>
                {kb.used_kb}KB {kb.ok ? "✓" : "!"}
              </span>
            )}
          </button>
          {kb.hint && <p className="text-xs text-fog-mute">{kb.hint}</p>}

          <button
            onClick={runCompliance}
            disabled={!processed || !spec || busy}
            className="btn-ghost w-full justify-between"
          >
            <span>{t.complianceCheck}</span>
            {issues && (
              <span className={`font-mono ${passed ? "text-accent" : "text-amber"}`}>
                {passed ? t.pass : t.issues(issues.length)}
              </span>
            )}
          </button>
          {issues && (
            <div className="text-xs space-y-1 mt-2 pt-3 border-t border-ink-line">
              {issues.map((i, idx) => (
                <div key={idx} className="flex gap-2 text-fog-dim">
                  <span className={i.severity === "error" ? "text-amber" : "text-fog-mute"}>
                    {i.severity === "error" ? "!" : "·"}
                  </span>
                  <div>
                    <span className="text-fog">{i.item}</span>: {i.hint}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* 步骤 5：导出 */}
        {processed && (
          <section className="card p-5 space-y-2">
            <div className="section-title mb-4">{t.step5}</div>
            <button
              onClick={() => download(processed, "idphoto.png")}
              className="btn-primary w-full"
            >
              {t.downloadPhoto}
            </button>
            <button onClick={printSheet} disabled={busy} className="btn-ghost w-full">
              {t.printSheet}
            </button>
            <button onClick={deletePhotos} className="btn-danger w-full text-xs mt-2">
              {t.deleteMy}
            </button>
          </section>
        )}

        {/* 错误提示 */}
        {err && (
          <div className="card p-4 border-amber/50 bg-amber-dim/10">
            <div className="text-amber text-xs leading-relaxed">{err}</div>
          </div>
        )}
      </div>

      {/* 隐藏 file input */}
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => e.target.files?.[0] && onFile(e.target.files[0])}
      />
    </div>
  );
}

function download(dataUrl: string, name: string) {
  const a = document.createElement("a");
  a.href = dataUrl;
  a.download = name;
  a.click();
}

function loadImage(src: string): Promise<HTMLCanvasElement> {
  return new Promise((res, rej) => {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement("canvas");
      c.width = img.width;
      c.height = img.height;
      c.getContext("2d")!.drawImage(img, 0, 0);
      res(c);
    };
    img.onerror = rej;
    img.src = src;
  });
}
