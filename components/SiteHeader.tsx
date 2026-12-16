import { bookingUrl } from "@/lib/site-data";

// 全ページ共通ヘッダー。主要導線（事例・料金・乗り換え・ブログ・髪のお悩みガイド）へ1タップで移動できる。
// モバイルではロゴ＋ブログ＋予約ボタンを1行に収めるため、折り返し禁止＋サイズを詰めている。
// 「髪のお悩みガイド」はモバイルでは1行目に収まらないため、2段目のサブナビに配置する（sm以上はブログの横）。
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-almond/60 bg-cream/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-3 sm:gap-3 sm:px-4 md:px-6">
        <a href="/" className="whitespace-nowrap font-serif text-sm font-semibold tracking-wide text-walnut sm:text-base md:text-lg">
          増毛エクステサロン<span className="ml-1 text-sage">smily</span>
        </a>
        <nav className="flex items-center gap-2 text-[13px] font-bold text-cocoa sm:gap-3 sm:text-sm md:gap-7" aria-label="主要メニュー">
          <a href="/cases" className="hidden whitespace-nowrap transition hover:text-walnut sm:inline">
            施術事例
          </a>
          <a href="/price" className="hidden whitespace-nowrap transition hover:text-walnut sm:inline">
            料金
          </a>
          <a href="/norikae" className="hidden whitespace-nowrap transition hover:text-walnut lg:inline">
            乗り換え
          </a>
          <a href="/blog" className="inline-flex min-h-11 items-center whitespace-nowrap transition hover:text-walnut" data-nav="blog">
            ブログ
          </a>
          <a href="/blog/symptom" className="hidden whitespace-nowrap transition hover:text-walnut sm:inline" data-nav="hair-guide">
            髪のお悩みガイド
          </a>
          <a href="/school" className="hidden whitespace-nowrap transition hover:text-walnut lg:inline" data-nav="school">
            スクール
          </a>
          <a href="/recruit" className="hidden whitespace-nowrap transition hover:text-walnut lg:inline" data-nav="recruit">
            求人
          </a>
          <a
            href={bookingUrl}
            data-cta="booking"
            data-cta-location="header"
            className="inline-flex min-h-11 items-center whitespace-nowrap rounded-full bg-walnut px-3 text-[13px] font-bold text-white transition hover:opacity-90 sm:px-4 sm:text-sm md:px-5"
          >
            予約ページへ
          </a>
        </nav>
      </div>
      {/* モバイル用サブナビ（1行目に収まらない事例・料金・乗り換えを2段目に横並びで表示） */}
      <nav className="border-t border-almond/50 sm:hidden" aria-label="主要メニュー（モバイル）">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-1.5 text-[13px] font-bold text-cocoa">
          <a href="/cases" className="inline-flex min-h-9 items-center whitespace-nowrap transition hover:text-walnut">
            施術事例
          </a>
          <a href="/price" className="inline-flex min-h-9 items-center whitespace-nowrap transition hover:text-walnut">
            料金
          </a>
          <a href="/norikae" className="inline-flex min-h-9 items-center whitespace-nowrap transition hover:text-walnut">
            乗り換え
          </a>
          <a href="/school" className="inline-flex min-h-9 items-center whitespace-nowrap transition hover:text-walnut">
            スクール
          </a>
          <a href="/recruit" className="inline-flex min-h-9 items-center whitespace-nowrap transition hover:text-walnut">
            求人
          </a>
          <a href="/blog/symptom" className="inline-flex min-h-9 items-center whitespace-nowrap text-sage underline decoration-sage/50 underline-offset-4 transition hover:text-walnut" data-nav="hair-guide-mobile">
            髪のお悩みガイド
          </a>
        </div>
      </nav>
    </header>
  );
}
