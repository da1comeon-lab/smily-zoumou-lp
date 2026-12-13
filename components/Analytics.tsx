"use client";

import { useEffect } from "react";

// GA4は環境変数 NEXT_PUBLIC_GA_ID が設定されている場合のみ読み込む。
// ID未設定の場合は何も読み込まず、CTAクリックの計測受け口（data-cta属性）だけが残る。
// 予約サイトへの遷移クリックを計測するもので、実際の予約完了とは区別する。
export function Analytics() {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  useEffect(() => {
    if (!gaId) return;
    const w = window as unknown as { gtag?: (...args: unknown[]) => void };
    if (typeof w.gtag !== "function") return;
    const onClick = (event: Event) => {
      const target = (event.target as HTMLElement).closest<HTMLElement>("[data-cta]");
      if (!target) return;
      w.gtag?.("event", "cta_click", {
        cta_type: target.dataset.cta ?? "unknown",
        cta_location: target.dataset.ctaLocation ?? "unknown",
        page_path: window.location.pathname
      });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [gaId]);

  if (!gaId) return null;

  return (
    <>
      <script async src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} />
      <script
        dangerouslySetInnerHTML={{
          __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`
        }}
      />
    </>
  );
}
