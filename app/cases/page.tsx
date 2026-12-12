import type { Metadata } from "next";
import { CTAButtons } from "@/components/CTAButtons";
import { SectionHeading } from "@/components/SectionHeading";
import { beforeAfterItems } from "@/lib/site-data";
import { siteUrl } from "@/lib/site-url";

const pageTitle = "施術事例一覧｜前髪・分け目・つむじの増毛エクステ｜大阪 smily";
const pageDescription =
  "大阪・関目高殿の増毛エクステ専門サロンsmilyの施術事例一覧。前髪・分け目・つむじの部位別に、本数・施術時間・料金の目安を紹介します。800本・1,200本の仕上がりの違いの参考に。";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/cases" },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `${siteUrl}/cases`,
    siteName: "増毛エクステサロンsmily",
    type: "website",
    locale: "ja_JP"
  }
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "施術事例一覧", item: `${siteUrl}/cases` }
  ]
};

const categories = ["前髪", "分け目", "つむじ", "頭頂部"];

export default function CasesPage() {
  return (
    <main className="px-4 py-12 md:px-6 md:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <div className="mx-auto max-w-6xl">
        <nav className="text-sm font-bold text-sage" aria-label="パンくず">
          <a href="/" className="underline underline-offset-4">ホーム</a>
          <span className="mx-2 text-cocoa">/</span>
          <span className="text-cocoa">施術事例一覧</span>
        </nav>
        <h1 className="mt-6 font-serif text-3xl font-bold leading-tight text-walnut md:text-4xl">施術事例一覧</h1>
        <p className="mt-4 max-w-3xl text-base leading-8 text-cocoa">
          部位ごとに、装着本数・施術時間・施術料金の目安を紹介します。特に800本・1,200本は、本数による仕上がりの違いを比べやすい本数です。事例は今後も順次追加していきます。
        </p>

        <div className="mt-6 flex flex-wrap gap-2" aria-label="部位で探す">
          {categories.map((category) => (
            <a key={category} href={`#case-${category}`} className="rounded-full border border-almond bg-white px-4 py-2 text-sm font-bold text-cocoa">
              {category}
            </a>
          ))}
        </div>

        <div className="mt-10 space-y-10">
          {beforeAfterItems.map((item) => (
            <article key={item.title} id={`case-${item.title}`} className="overflow-hidden rounded-[1.75rem] border border-almond bg-white shadow-soft md:grid md:grid-cols-2">
              <div className="bg-cream p-2 md:p-3">
                <img src={item.imageSrc} alt={item.imageAlt} loading="lazy" className="block h-auto w-full rounded-2xl" />
              </div>
              <div className="p-6 md:p-8">
                <h2 className="text-xl font-bold text-walnut">{item.title}</h2>
                <p className="mt-3 text-base leading-7 text-cocoa">{item.caption}</p>
                <dl className="mt-5 space-y-2 text-base leading-7 text-cocoa">
                  <div className="flex gap-3"><dt className="w-24 shrink-0 font-bold text-walnut">装着本数</dt><dd>{item.estimate.replace("目安：", "")}</dd></div>
                  <div className="flex gap-3"><dt className="w-24 shrink-0 font-bold text-walnut">施術時間</dt><dd>{item.time}</dd></div>
                  <div className="flex gap-3"><dt className="w-24 shrink-0 font-bold text-walnut">施術料金</dt><dd>{item.price}（初回料金の目安）</dd></div>
                  <div className="flex gap-3"><dt className="w-24 shrink-0 font-bold text-walnut">内容</dt><dd>{item.detail}</dd></div>
                </dl>
              </div>
            </article>
          ))}

          <article id="case-頭頂部" className="rounded-[1.75rem] border border-dashed border-almond bg-white/60 p-6 md:p-8">
            <h2 className="text-xl font-bold text-walnut">頭頂部</h2>
            <p className="mt-3 text-base leading-7 text-cocoa">
              頭頂部の事例は現在準備中です。掲載できる実例が整い次第、こちらに追加します。本数の目安や料金は
              <a href="/price" className="mx-1 font-bold text-sage underline underline-offset-4">料金ページ</a>
              をご覧ください。
            </p>
          </article>
        </div>

        <p className="mt-8 text-sm leading-7 text-cocoa">
          ※本数や仕上がりは髪質・状態によって変わります。年代別の事例は、お客様の掲載許可が確認できたものから順次追加します。
        </p>
        <div className="mx-auto mt-10 max-w-md">
          <CTAButtons stacked />
        </div>
      </div>
    </main>
  );
}
