import type { Metadata } from "next";
import { CTAButtons } from "@/components/CTAButtons";
import { SectionHeading } from "@/components/SectionHeading";
import { Simulator } from "@/components/Simulator";
import { blogLinks, fittingPrices, menuGroups, repairPrices } from "@/lib/site-data";
import { siteUrl } from "@/lib/site-url";

const pageTitle = "増毛エクステの料金・年間維持費｜大阪・関目高殿 smily";
const pageDescription =
  "増毛エクステの装着料金（400本8,000円〜2,000本28,000円）、リペア料金（1時間4,000円／2時間8,000円）、乗り換え料金と年間維持費の試算。大阪・関目高殿のsmilyは高額な契約・回数券なしの完全都度払いです。";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/price" },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `${siteUrl}/price`,
    siteName: "増毛エクステサロンsmily",
    type: "website",
    locale: "ja_JP",
    images: [{ url: "/smily-main-hero-v2.png", width: 1536, height: 1024, alt: "大阪の増毛エクステ専門店smily" }]
  }
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "料金・年間維持費", item: `${siteUrl}/price` }
  ]
};

export default function PricePage() {
  return (
    <main className="px-4 py-12 md:px-6 md:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <div className="mx-auto max-w-6xl">
        <nav className="text-sm font-bold text-sage" aria-label="パンくず">
          <a href="/" className="underline underline-offset-4">ホーム</a>
          <span className="mx-2 text-cocoa">/</span>
          <span className="text-cocoa">料金・年間維持費</span>
        </nav>
        <h1 className="mt-6 font-serif text-3xl font-bold leading-tight text-walnut md:text-4xl">
          増毛エクステの料金・年間維持費
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-8 text-cocoa">
          smilyの料金は、初回の装着料金だけでなく、続ける場合のリペア料金まで先に分かる形にしています。高額な契約や回数券の購入は必要なく、完全都度払いです。必要なときに、必要な本数だけ追加できます。
        </p>

        <section className="mt-10 overflow-hidden rounded-[1.75rem] border border-almond bg-white shadow-soft">
          <table className="w-full text-left text-sm sm:text-base">
            <caption className="px-4 pt-6 text-left text-lg font-bold text-walnut sm:px-6">装着料金（初回）</caption>
            <thead>
              <tr className="text-sm text-cocoa">
                <th className="px-4 py-3 font-bold sm:px-6">装着本数</th>
                <th className="px-3 py-3 font-bold sm:px-6">施術時間</th>
                <th className="px-3 py-3 text-right font-bold sm:px-6">料金</th>
                <th className="px-4 py-3 text-right font-bold sm:px-6">1本あたり</th>
              </tr>
            </thead>
            <tbody>
              {fittingPrices.map((row) => (
                <tr key={row.count} className={`border-t border-almond/70 ${row.recommended ? "bg-linen/70" : ""}`}>
                  <td className="px-4 py-4 font-bold text-walnut sm:px-6">
                    {row.count}
                    {row.recommended ? <span className="ml-2 rounded-full bg-blush px-2 py-0.5 text-xs font-bold text-white sm:ml-3 sm:px-3">おすすめ</span> : null}
                  </td>
                  <td className="px-3 py-4 text-cocoa sm:px-6">{row.time}</td>
                  <td className="px-3 py-4 text-right font-serif text-lg font-bold text-walnut sm:px-6">¥{row.price.toLocaleString("ja-JP")}</td>
                  <td className="px-4 py-4 text-right text-cocoa sm:px-6">{row.perUnit}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="px-4 pb-6 pt-2 text-sm leading-6 text-cocoa sm:px-6">初回メニューはご新規の女性・平日のご予約が対象です。本数が多いほど1本あたりの料金は下がりますが、必要な本数は気になる範囲で決まります。下の料金グループで、初回／乗り換え／再来セットの適用条件を分けて掲載しています。</p>
        </section>

        <section className="mt-8 rounded-[1.75rem] border border-almond bg-white p-6 shadow-soft">
          <h2 className="text-lg font-bold text-walnut">リペア（メンテナンス）料金</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {repairPrices.map((row) => (
              <li key={row.name} className="flex items-center justify-between rounded-2xl bg-cream px-5 py-4">
                <span className="font-bold text-walnut">{row.name}</span>
                <span className="font-serif text-lg font-bold text-walnut">¥{row.price.toLocaleString("ja-JP")}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm leading-7 text-cocoa">
            リペアは当店で付けた分が対象で、1〜2か月ごとが目安です。セットメニュー（リペア＋追加装着）は下の料金グループをご覧ください。
          </p>
        </section>

        <div className="mt-10">
          <SectionHeading eyebrow="Simulator" title="年間維持費シミュレーター" lead="初回本数・メンテナンス周期・リペア時間・追加装着の回数を選ぶと、初年度の合計費用と、初回費用がかからない2年目以降の年間維持費・月平均が試算できます。" />
          <div className="mx-auto max-w-4xl">
            <Simulator />
          </div>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {menuGroups.map((group) => (
            <section key={group.title} className="rounded-[1.75rem] border border-almond bg-white p-5 shadow-soft">
              <h2 className="text-xl font-bold text-walnut">{group.title}</h2>
              <p className="mt-2 text-sm leading-6 text-cocoa">{group.description}</p>
              <div className="mt-5 space-y-3">
                {group.menus.map((menu) => (
                  <article key={menu.name} className={`rounded-2xl p-4 ${"recommended" in menu && menu.recommended ? "bg-linen ring-1 ring-blush/60" : "bg-cream"}`}>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-sm font-bold leading-6 text-walnut">
                        {menu.name}
                        {"recommended" in menu && menu.recommended ? <span className="ml-2 rounded-full bg-blush px-2 py-0.5 text-[11px] font-bold text-white">おすすめ</span> : null}
                      </h3>
                      <p className="shrink-0 text-lg font-bold text-cocoa">{menu.price}</p>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-cocoa">{menu.detail}</p>
                    {menu.condition ? <p className="mt-3 rounded-full bg-white px-3 py-2 text-xs font-semibold text-sage">{menu.condition}</p> : null}
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>

        <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-7 text-cocoa">
          他店からの乗り換え料金・条件は
          <a href="/norikae" className="mx-1 font-bold text-sage underline underline-offset-4">乗り換え専用ページ</a>
          にまとめています。
        </p>

        <section className="mx-auto mt-12 max-w-4xl">
          <h2 className="text-center text-xl font-bold text-walnut">料金について、もっと詳しく</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {[blogLinks[3], blogLinks[0], blogLinks[4]].map((post) => (
              <a key={post.href} href={post.href} className="rounded-2xl border border-almond bg-white p-5 shadow-sm transition hover:shadow-soft">
                <h3 className="text-base font-bold text-walnut">{post.title}</h3>
                <p className="mt-2 text-sm leading-6 text-cocoa">{post.excerpt}</p>
              </a>
            ))}
          </div>
        </section>

        <div className="mx-auto mt-10 max-w-md">
          <CTAButtons stacked location="price-bottom" guide />
        </div>
      </div>
    </main>
  );
}
