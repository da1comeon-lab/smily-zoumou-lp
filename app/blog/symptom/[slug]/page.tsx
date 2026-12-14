import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BihadadoBox } from "@/components/affiliate-boxes";
import { blogLinks, bookingUrl, lineUrl, symptomHubs } from "@/lib/site-data";
import { siteUrl } from "@/lib/site-url";

type SymptomProps = {
  params: Promise<{ slug: string }>;
};

// 症状に即したサービスページへの文脈リンク（円形ハブは受診案内主体のため置かない）
const serviceLinks: Record<string, { href: string; label: string }> = {
  wakeme: { href: "/price", label: "分け目800本の料金と本数の目安を見る" },
  tsumuji: { href: "/price", label: "つむじ800〜1,200本の料金目安を見る" },
  maegami: { href: "/price", label: "前髪400〜800本の料金目安を見る" },
  overall: { href: "/cases", label: "全体のボリューム感を整えた施術事例を見る" },
  nukege: { href: "/", label: "見た目を整える選択肢としての増毛エクステ（トップページ）" },
  scalp: { href: "/", label: "見た目を整える増毛エクステという方法（トップページ）" },
  shiraga: { href: "/price", label: "ボリュームを整える場合の料金目安を見る" }
};

export function generateStaticParams() {
  return symptomHubs.map((hub) => ({ slug: hub.slug }));
}

export async function generateMetadata({ params }: SymptomProps): Promise<Metadata> {
  const { slug } = await params;
  const hub = symptomHubs.find((item) => item.slug === slug);
  if (!hub) {
    return {};
  }
  return {
    title: `${hub.name}が気になる方へ｜髪のお悩みガイド・大阪のsmily`,
    description: hub.intro,
    alternates: {
      canonical: `/blog/symptom/${slug}`
    },
    openGraph: {
      title: `${hub.name}が気になる方へ｜髪のお悩みガイド・大阪のsmily`,
      description: hub.intro,
      url: `${siteUrl}/blog/symptom/${slug}`,
      type: "article",
      siteName: "増毛エクステサロンsmily",
      locale: "ja_JP"
    }
  };
}

export default async function SymptomHubPage({ params }: SymptomProps) {
  const { slug } = await params;
  const hub = symptomHubs.find((item) => item.slug === slug);
  if (!hub) {
    notFound();
  }

  const articles = hub.articleSlugs
    .map((articleSlug) => blogLinks.find((link) => link.href === `/blog/${articleSlug}`))
    .filter((link): link is (typeof blogLinks)[number] => Boolean(link));

  const blocks = [
    { heading: "考えられること", body: hub.consider, band: "#7d8471", bg: "#f0f1ea" },
    { heading: "根拠のある選択肢", body: hub.options, band: "#a98a68", bg: "#f7f2e7" },
    { heading: "当店でできること（見た目）", body: hub.salon, band: "#3e362e", bg: "#f2ebdf" },
    { heading: "受診の目安", body: hub.visit, band: "#a05c50", bg: "#f8efec" }
  ];

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "ホーム", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "増毛エクステ関連記事", item: `${siteUrl}/blog` },
      { "@type": "ListItem", position: 3, name: "髪のお悩みガイド", item: `${siteUrl}/blog/symptom` },
      { "@type": "ListItem", position: 4, name: hub.name, item: `${siteUrl}/blog/symptom/${slug}` }
    ]
  };

  return (
    <main className="bg-cream px-4 py-12 text-walnut md:px-6 md:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <article className="mx-auto max-w-3xl rounded-[1.75rem] border border-almond bg-white p-6 shadow-soft md:p-10">
        <nav className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-bold text-sage" aria-label="ページ移動">
          <a href="/" className="underline underline-offset-4">smilyトップへ戻る</a>
          <a href="/blog/symptom" className="underline underline-offset-4">症状一覧へ戻る</a>
          <a href="/blog" className="underline underline-offset-4">記事一覧へ戻る</a>
        </nav>
        <p className="mt-6 inline-flex items-center gap-2 rounded-full px-4 py-1 text-sm font-bold text-walnut" style={{ backgroundColor: hub.tint }}>
          <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ backgroundColor: hub.accent }} aria-hidden="true" />
          髪のお悩みガイド：症状から探す
        </p>
        <h1 className="mt-6 text-3xl font-bold leading-tight md:text-4xl">{hub.name}が気になる方へ</h1>
        <p className="mt-5 text-base leading-8 text-cocoa">{hub.intro}</p>

        <div className="mt-6 rounded-2xl border border-almond p-5" style={{ backgroundColor: hub.tint }}>
          <p className="text-sm font-bold text-walnut">このページで分かること</p>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-7 text-cocoa">
            <li>{hub.name}について、考えられること</li>
            <li>根拠のある選択肢と、見た目を整える方法</li>
            <li>皮膚科などへ相談した方がいい目安</li>
          </ul>
        </div>

        <div className="mt-8 space-y-6">
          {blocks.map((block) => (
            <section key={block.heading} className="overflow-hidden rounded-2xl border border-almond" style={{ backgroundColor: block.bg }}>
              <h2 className="px-5 py-3 text-base font-bold text-white md:text-lg" style={{ backgroundColor: block.band }}>
                {block.heading}
              </h2>
              <p className="px-5 py-4 text-sm leading-8 text-cocoa md:text-base">{block.body}</p>
            </section>
          ))}
        </div>

        {slug === "scalp" ? <BihadadoBox /> : null}

        <nav className="mt-10" aria-label="この症状の記事">
          <h2 className="text-xl font-bold leading-8 text-walnut">この症状について、もっと読む</h2>
          <div className="mt-4 grid gap-3">
            {articles.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-2xl border border-almond bg-white p-4"
              >
                <span className="text-sm font-bold text-sage">{link.title}</span>
                <span className="mt-1 block text-sm leading-7 text-cocoa">{link.excerpt}</span>
              </a>
            ))}
          </div>
        </nav>

        <div className="mt-10 border-t border-almond pt-5">
          <p className="text-xs font-bold text-cocoa">出典（本文の根拠にしたもの）</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-xs leading-6 text-cocoa">
            <li>日本皮膚科学会「男性型および女性型脱毛症診療ガイドライン 2017年版」「円形脱毛症診療ガイドライン 2024年版」</li>
            <li>厚生労働省・PMDA等の公的情報（医薬品・医薬部外品・化粧品の区分と効能範囲について）</li>
          </ul>
          <p className="mt-2 text-xs leading-6 text-cocoa">
            ※このページは一般的な情報のまとめです。診断や治療を行うものではありません。
          </p>
        </div>

        <div className="mt-10 rounded-2xl bg-cream p-5">
          <p className="text-sm font-bold text-walnut">大阪で増毛エクステを相談する</p>
          <p className="mt-2 text-sm leading-7 text-cocoa">
            関目高殿駅徒歩1分の増毛エクステサロンsmilyで、気になる部分を相談しながら本数を決められます。
          </p>
          {serviceLinks[slug] ? (
            <p className="mt-3 text-sm font-bold text-sage">
              <a href={serviceLinks[slug].href} className="underline underline-offset-4">
                {serviceLinks[slug].label}
              </a>
            </p>
          ) : null}
          <a href={lineUrl} data-cta="line" data-cta-location="symptom-hub" className="mt-5 flex min-h-14 items-center justify-center rounded-full bg-line px-6 text-base font-bold text-white shadow-card transition hover:opacity-90">
            LINEで無料相談
          </a>
          <a href={bookingUrl} data-cta="booking" data-cta-location="symptom-hub" className="mt-3 flex min-h-12 items-center justify-center rounded-full bg-walnut px-6 text-sm font-bold text-white transition hover:opacity-90">
            空席確認・WEB予約
          </a>
        </div>
      </article>
    </main>
  );
}
