import { bookingUrl } from "@/lib/site-data";

// 全ページ共通ヘッダー。主要導線（事例・料金・乗り換え・ブログ）へ1タップで移動できる。
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-almond/60 bg-cream/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 md:px-6">
        <a href="/" className="font-serif text-base font-semibold tracking-wide text-walnut md:text-lg">
          増毛エクステサロン<span className="ml-1 text-sage">smily</span>
        </a>
        <nav className="flex items-center gap-4 text-sm font-bold text-cocoa md:gap-7" aria-label="主要メニュー">
          <a href="/cases" className="hidden transition hover:text-walnut sm:inline">
            施術事例
          </a>
          <a href="/price" className="hidden transition hover:text-walnut sm:inline">
            料金
          </a>
          <a href="/norikae" className="hidden transition hover:text-walnut lg:inline">
            乗り換え
          </a>
          <a href="/blog" className="inline-flex min-h-11 items-center transition hover:text-walnut" data-nav="blog">
            ブログ
          </a>
          <a
            href={bookingUrl}
            data-cta="booking"
            data-cta-location="header"
            className="inline-flex min-h-11 items-center rounded-full bg-walnut px-4 text-sm font-bold text-white transition hover:opacity-90 md:px-5"
          >
            予約ページへ
          </a>
        </nav>
      </div>
    </header>
  );
}
