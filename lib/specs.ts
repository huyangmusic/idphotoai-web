// 前端共享的规格源。构建期从 web/shared/specs.json 读（Vercel 部署只含 web/ 子目录）。
import raw from "../shared/specs.json";
const specsJson: any = (raw as any).default ?? raw;

export type Lang = "en" | "zh" | "ja";

export interface Spec {
  id: string;
  category: string;
  country: string;
  i18n: { en: string; zh: string; ja: string };
  min_dim: number[];
  max_dim: number[];
  aspect: string;
  min_kb: number | null;
  max_kb: number | null;
  format: string;
  bg: string;
  max_age_days: number | null;
  verify_status: string;
  kb_user_fill?: boolean;
  notes: string;
}

export const SPECS: Spec[] = (specsJson.specs ?? []).map(
  (s: Spec) => ({ ...s }),
);

export function getSpec(id: string): Spec | undefined {
  return SPECS.find((s) => s.id === id);
}

export function specLabel(s: Spec, lang: Lang = "en"): string {
  return s.i18n[lang] ?? s.i18n.en;
}
