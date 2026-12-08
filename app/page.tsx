"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { SPECS, specLabel } from "@/lib/specs";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    // 检测浏览器语言，自动跳转
    const lang = navigator.language.toLowerCase();
    if (lang.startsWith("zh")) {
      router.replace("/zh");
    } else if (lang.startsWith("ja")) {
      router.replace("/ja");
    } else {
      router.replace("/en");
    }
  }, [router]);

  // 加载中状态（暗房风格）
  return (
    <main className="relative min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 border-2 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-6" />
        <div className="font-mono text-sm text-accent tracking-widest">ENTERING THE DARKROOM…</div>
      </div>
    </main>
  );
}
