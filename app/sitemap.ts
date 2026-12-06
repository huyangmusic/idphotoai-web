import type { MetadataRoute } from "next";
import { SPECS } from "@/lib/specs";

const BASE = process.env.NEXT_PUBLIC_SITE ?? "https://idphotoai.app";
const LANGS = ["en", "zh", "ja"] as const;

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date().toISOString();
  const urls: MetadataRoute.Sitemap = [
    { url: `${BASE}/en`, lastModified: now, changeFrequency: "weekly" },
    { url: `${BASE}/zh`, lastModified: now, changeFrequency: "weekly" },
    { url: `${BASE}/ja`, lastModified: now, changeFrequency: "weekly" },
  ];
  for (const lang of LANGS) {
    for (const s of SPECS) {
      urls.push({
        url: `${BASE}/${lang}/specs/${s.id}`,
        lastModified: now,
        changeFrequency: "weekly",
      });
    }
  }
  return urls;
}
