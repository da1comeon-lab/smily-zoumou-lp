import type { Metadata } from "next";
import { SectionHeading } from "@/components/SectionHeading";
import {
  bookingUrl,
  lineUrl,
  norikaeComparison,
  norikaeDeclarations,
  norikaeFaqs,
  norikaePrices,
  norikaeSimulation,
  norikaeSteps
} from "@/lib/site-data";
import { siteUrl } from "@/lib/site-url";

const pageTitle = "他店からの乗り換え｜増毛エクステの乗り換え価格・流れ｜大阪・関目高殿 smily";
const pageDescription =
  "他店で増毛エクステを付けている方の乗り換えページ。他店分は仕様上、外せないうえそのまま使うこともできないため、今付いている分が付け替えのタイミングになった時に当店のエクステを新規に付けます。乗り換え価格400本7,000円〜、年間費用の試算、乗り換えの流れを掲載。相談はLINEで無料、契約・回数券・物販なしの完全都度払い、男性も可。大阪市旭区・関目高殿駅、完全個室1席。";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: "/norikae"
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `${siteUrl}/norikae`,
    siteName: "増毛エクステサロンsmily",
    type: "website",
    locale: "ja_JP",
    images: [
      {
        url: "/before-after-part.webp",
        width: 1200,
        height: 900,
        alt: "大阪の増毛エクステ施術例 分け目800本の仕上がりイメージ"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription
  }
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: norikaeFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.a
    }
  }))
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "他店からの乗り換え", item: `${siteUrl}/norikae` }
  ]
};

const badges = [
  "乗り換え価格 400本 ¥7,000〜",
  "契約なし・回数券なし・物販なし・完全都度払い",
  "相談はLINEで無料",
  "完全個室・1席・担当は同じ1人"
];

function LineFirstCtas() {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <a
        href={lineUrl}
        className="inline-flex min-h-14 items-center justify-center rounded-full bg-line px-6 py-3 text-sm font-bold text-white shadow-soft transition hover:opacity-90 focus:outline-none focus:ring-4 focus:ring-line/30"
      >
        LINEで無料相談する
      </a>
      <a
        href={bookingUrl}
        className="inline-flex min-h-14 items-center justify-center rounded-full bg-walnut px-6 py-3 text-sm font-bold text-white shadow-soft transition hover:opacity-90 focus:outline-none focus:ring-4 focus:ring-sage/30"
      >
        HPBで乗り換えクーポンを見る
      </a>
    </div>
  );
}

export default function NorikaePage() {
  return (
    <main className="pb-24 md:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="relative overflow-hidden px-4 pb-16 pt-5 md:px-6 md:pb-24">
        <div className="mx-auto flex max-w-6xl items-center justify-between py-3">
          <a href="/" className="font-serif text-base font-semibold tracking-wide text-walnut md:text-lg">
            増毛エクステサロンsmily
          </a>
          <a
            href={bookingUrl}
            className="inline-flex min-h-12 items-center rounded-full bg-cream px-4 text-sm font-semibold text-cocoa underline underline-offset-4 md:bg-transparent md:px-0"
          >
            予約ページへ
          </a>
        </div>

        <div className="mx-auto max-w-4xl pt-7 md:pt-12">
          <p className="text-xs font-bold tracking-[0.14em] text-sage">大阪・関目高殿｜他店からの乗り換え</p>
          <h1 className="mt-3 text-3xl font-bold leading-snug text-walnut md:text-4xl">
            他店の増毛エクステから、乗り換えを考えている方へ
          </h1>
          <p className="mt-4 text-[15px] leading-8 text-cocoa md:text-base">
            他店で付けたエクステは、仕様上、外せないうえ、そのまま付け替え（再利用）することもできません。当店への乗り換えは、今付いている分が付け替えのタイミングになった時に、当店のエクステを新規に付けていく形になります。その分、乗り換え価格をご用意しています。流れと総額は、施術の前に必ずお伝えします。
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {badges.map((badge) => (
              <div key={badge} className="rounded-2xl border border-almond bg-white/90 px-5 py-4 text-sm font-bold text-cocoa shadow-sm">
                {badge}
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm leading-7 text-cocoa">
            乗り換えは男女OKです。リピーターの方のご予約を優先するため、乗り換えの受付は月10名までです。
          </p>
          <div className="mt-6 max-w-2xl">
            <LineFirstCtas />
          </div>
          <p className="mt-3 text-xs leading-6 text-cocoa/75">
            LINE相談では、付けた時期・おおよその本数・今の状態の写真を送ってください。相談は予約枠を使いません。
          </p>
        </div>
      </section>

      <section className="section-pad bg-white/70">
        <SectionHeading
          eyebrow="Price"
          title="乗り換え価格"
          lead="乗り換え価格は平日のご予約が対象で、各1,000円OFFです。男女とも同じ価格・条件です。"
        />
        <div className="mx-auto max-w-4xl overflow-x-auto rounded-[1.75rem] border border-almond bg-white shadow-soft">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="border-b border-almond bg-cream text-walnut">
                <th className="px-5 py-4 font-bold">本数</th>
                <th className="px-5 py-4 font-bold">初回価格</th>
                <th className="px-5 py-4 font-bold">乗り換え価格（平日）</th>
                <th className="px-5 py-4 font-bold">1本あたり（乗り換え）</th>
              </tr>
            </thead>
            <tbody>
              {norikaePrices.map((row) => (
                <tr key={row.count} className="border-b border-almond/60 last:border-b-0">
                  <td className="px-5 py-4 font-bold text-walnut">{row.count}</td>
                  <td className="px-5 py-4 text-cocoa">{row.first}</td>
                  <td className="px-5 py-4 font-bold text-cocoa">{row.norikae}</td>
                  <td className="px-5 py-4 text-cocoa">{row.per}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mx-auto mt-4 max-w-4xl text-xs leading-6 text-cocoa/75">
          乗り換えた後は、当店で付けた分のリペアが可能です（リペアのみ2時間 ¥8,000／リペア1時間＋400本 ¥12,000／リペア1時間＋800本 ¥17,000／リペア2時間＋400本 ¥16,000）。これらは当店で付けた分のリペア価格で、他店分には適用されません。
        </p>
      </section>

      <section className="section-pad bg-cream/70">
        <SectionHeading
          eyebrow="Comparison"
          title="他店と比べると、どれくらい変わるか"
          lead="公開されている料金をもとに、1本あたりの単価まで含めて比べられるようにまとめました。"
        />
        <div className="mx-auto max-w-6xl overflow-x-auto rounded-[1.75rem] border border-almond bg-white shadow-soft">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead>
              <tr className="border-b border-almond bg-cream text-walnut">
                <th className="px-5 py-4 font-bold">店</th>
                <th className="px-5 py-4 font-bold">400本</th>
                <th className="px-5 py-4 font-bold">800本</th>
                <th className="px-5 py-4 font-bold">1,200本</th>
                <th className="px-5 py-4 font-bold">1本単価</th>
                <th className="px-5 py-4 font-bold">備考</th>
              </tr>
            </thead>
            <tbody>
              {norikaeComparison.map((row) => (
                <tr key={row.shop} className="border-b border-almond/60 last:border-b-0">
                  <td className="px-5 py-4 font-bold text-walnut">{row.shop}</td>
                  <td className="px-5 py-4 text-cocoa">{row.c400}</td>
                  <td className="px-5 py-4 text-cocoa">{row.c800}</td>
                  <td className="px-5 py-4 text-cocoa">{row.c1200}</td>
                  <td className="px-5 py-4 text-cocoa">{row.per}</td>
                  <td className="px-5 py-4 text-cocoa">{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mx-auto mt-4 max-w-6xl space-y-2 text-xs leading-6 text-cocoa/75">
          <p>※他店の価格帯は、各社公式サイト等の公開情報を2026年12月3日に確認した目安です。キャンペーンや改定で変わる場合があります。</p>
          <p>※「1本」の数え方・結び方は店によって異なります。当店は自毛1本に対して複数本を結ぶ方式で、400本は自毛約67本分が目安です。単価は比較のための目安としてご覧ください。</p>
          <p>※大手は契約価格が公式に全面公開されていない場合が多く、単価は比較メディア等の掲載値をもとにしたレンジです。正確な金額は各社のカウンセリングでご確認ください。</p>
        </div>
      </section>

      <section className="section-pad bg-white/70">
        <SectionHeading
          eyebrow="Simulation"
          title="年間でいくらになるか"
          lead="初回は付け替えのタイミングで当店分を新規装着し、2回目以降のリペアは当店で付けた分のリペア、という前提の試算例です。"
        />
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-2">
          {norikaeSimulation.map((model) => (
            <section key={model.model} className="rounded-[1.75rem] border border-almond bg-white p-5 shadow-soft">
              <h3 className="text-lg font-bold leading-7 text-walnut">{model.model}</h3>
              <div className="mt-4 space-y-3">
                {model.rows.map(([when, what, price]) => (
                  <div key={when} className="rounded-2xl bg-cream p-4">
                    <p className="text-xs font-bold tracking-[0.12em] text-sage">{when}</p>
                    <p className="mt-2 text-sm leading-6 text-cocoa">{what}</p>
                    <p className="mt-2 text-base font-bold text-walnut">{price}</p>
                  </div>
                ))}
              </div>
              <p className="mt-4 rounded-full bg-linen px-4 py-2 text-center text-sm font-bold text-walnut">{model.total}</p>
            </section>
          ))}
        </div>
        <div className="mx-auto mt-6 max-w-4xl space-y-3 text-sm leading-7 text-cocoa">
          <p>
            増毛1,000本維持の年間目安として、メディアでは年間15万〜24万円という数字が紹介されています（各メディア等の公開情報を2026年12月3日に確認）。今通っているお店で、去年1年間に合計いくら払ったか思い出してみてください。その金額と比べて、無理のない方を選んでください。
          </p>
          <p className="text-xs leading-6 text-cocoa/75">
            ※試算はモデルケースです。リペアの頻度（当店推奨は1〜2か月に1回）、追加する本数、髪の状態で実際の金額は変わります。正確な年間目安は、LINE相談で今の状態を見てからお伝えします。
          </p>
          <p className="text-xs leading-6 text-cocoa/75">
            ※当店は契約・回数券・物販なしの完全都度払いのため、試算以外の費用が後から発生することはありません。
          </p>
        </div>
      </section>

      <section className="section-pad">
        <SectionHeading
          eyebrow="Flow"
          title="乗り換えの流れ"
          lead="他店のエクステは仕様上、外せないうえ、付け替え（再利用）もできません。その前提で、流れは次の4ステップです。"
        />
        <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-2">
          {norikaeSteps.map((step) => (
            <div key={step.label} className="rounded-2xl border border-almond bg-white p-6 shadow-sm">
              <p className="text-xs font-bold tracking-[0.18em] text-sage">{step.label}</p>
              <h3 className="mt-3 text-lg font-bold text-walnut">{step.title}</h3>
              <p className="mt-3 text-sm leading-7 text-cocoa">{step.text}</p>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-6 max-w-3xl rounded-2xl border border-almond bg-cream p-5 text-center text-sm leading-7 text-cocoa">
          「今付いているエクステをそのまま使いたい」という方には、当店の乗り換えは合いません。再利用はできない代わりに、乗り換え価格と完全都度払いで、年間の総額を抑える形をご提案しています。
        </p>
      </section>

      <section className="section-pad bg-linen/60">
        <SectionHeading
          eyebrow="Policy"
          title="当店の決めごと"
          lead="契約なし／回数券なし／物販なし・完全都度払い。担当は最初から最後まで同じ1人です。"
        />
        <div className="mx-auto max-w-5xl overflow-hidden rounded-[1.75rem] border border-almond bg-white shadow-soft">
          {norikaeDeclarations.map(([concern, declaration]) => (
            <div key={concern} className="grid gap-2 border-b border-almond/70 px-5 py-4 last:border-b-0 md:grid-cols-[16rem_1fr] md:px-7">
              <p className="text-sm font-bold text-walnut">{concern}</p>
              <p className="text-sm leading-7 text-cocoa">{declaration}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-pad bg-white/70">
        <SectionHeading eyebrow="FAQ" title="乗り換えでよくある質問" />
        <div className="mx-auto max-w-4xl space-y-3">
          {norikaeFaqs.map((faq, index) => (
            <details key={faq.q} open={index < 2} className="group rounded-2xl bg-white p-5 shadow-sm">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-bold text-walnut">
                <span>
                  <span className="mr-2 text-sage">Q.</span>
                  {faq.q}
                </span>
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-cream text-cocoa transition group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-4 border-t border-almond/70 pt-4 text-sm leading-7 text-cocoa">
                <span className="mr-2 font-bold text-blush">A.</span>
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </section>

      <section className="section-pad">
        <SectionHeading
          eyebrow="Salon"
          title="店舗情報・予約"
          lead="ご相談はLINEが第1の窓口です。すぐに予約したい方は、HPBの乗り換えクーポンからご予約いただけます。"
        />
        <div className="mx-auto max-w-4xl">
          <dl className="overflow-hidden rounded-[1.75rem] border border-almond bg-white shadow-soft">
            {[
              ["店舗名", "増毛エクステサロンsmily"],
              ["住所", "大阪府大阪市旭区高殿4丁目22-22 ジョイテル高殿311"],
              ["最寄り駅", "大阪市営地下鉄谷町線「関目高殿」駅 4番出口"],
              ["営業時間", "10:00〜20:00。完全予約制のため、予約がある日のみ営業。"],
              ["席数", "セット面1席"],
              ["スタッフ", "スタイリスト1人"],
              ["駐車場", "なし。近隣にコインパーキングあり。"],
              ["LINE ID", "@smily"]
            ].map(([label, value]) => (
              <div key={label} className="grid gap-2 border-b border-almond/70 px-5 py-4 last:border-b-0 md:grid-cols-[10rem_1fr] md:px-7">
                <dt className="text-sm font-bold text-walnut">{label}</dt>
                <dd className="text-sm leading-7 text-cocoa">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-7">
            <LineFirstCtas />
          </div>
          <p className="mt-5 text-center text-sm">
            <a href="/" className="font-bold text-sage underline underline-offset-4">
              smilyトップページへ戻る
            </a>
          </p>
        </div>
      </section>

      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-almond bg-white/94 p-3 shadow-[0_-12px_30px_rgba(63,48,40,0.10)] backdrop-blur md:hidden">
        <div className="mx-auto grid max-w-md grid-cols-2 gap-2">
          <a href={lineUrl} className="inline-flex min-h-12 items-center justify-center rounded-full bg-walnut px-3 text-sm font-bold text-white">
            LINE相談
          </a>
          <a href={bookingUrl} className="inline-flex min-h-12 items-center justify-center rounded-full border border-cocoa/25 bg-cream px-3 text-sm font-bold text-cocoa">
            予約する
          </a>
        </div>
      </div>
    </main>
  );
}
