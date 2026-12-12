import Image from "next/image";
import { CTAButtons } from "@/components/CTAButtons";
import { SectionHeading } from "@/components/SectionHeading";
import { Simulator } from "@/components/Simulator";
import {
  beforeAfterItems,
  bookingUrl,
  concerns,
  dormantPoints,
  faqs,
  fittingPrices,
  lineUrl,
  menuGroups,
  ownerMessage,
  reasons,
  recommendedBlogLinks,
  repairPrices,
  seoContentBlocks,
  shopInfo,
  steps,
  trustHighlights
} from "@/lib/site-data";
import { siteUrl } from "@/lib/site-url";

const googleMapEmbedUrl =
  "https://www.google.com/maps?q=%E5%A4%A7%E9%98%AA%E5%BA%9C%E5%A4%A7%E9%98%AA%E5%B8%82%E6%97%AD%E5%8C%BA%E9%AB%98%E6%AE%BF4%E4%B8%81%E7%9B%AE22-22%20%E3%82%B8%E3%83%A7%E3%82%A4%E3%83%86%E3%83%AB%E9%AB%98%E6%AE%BF311&output=embed";

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": ["BeautySalon", "LocalBusiness"],
  name: "増毛エクステサロンsmily",
  alternateName: "ゾウモウエクステサロン スマイリー",
  url: siteUrl,
  sameAs: [bookingUrl],
  image: `${siteUrl}/smily-main-hero-v2.png`,
  hasMap: googleMapEmbedUrl,
  description:
    "大阪市旭区・関目高殿駅徒歩1分の増毛エクステ専門サロン。今ある髪を活かして分け目・つむじ・前髪のボリューム感を整えます。高額な契約・回数券なしの完全都度払い、完全個室・マンツーマン施術。",
  telephone: "090-9258-7547",
  address: {
    "@type": "PostalAddress",
    addressCountry: "JP",
    postalCode: "535-0031",
    addressRegion: "大阪府",
    addressLocality: "大阪市旭区",
    streetAddress: "高殿4丁目22-22 ジョイテル高殿311"
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "10:00",
      closes: "20:00"
    }
  ],
  priceRange: "¥4,000-¥28,000",
  paymentAccepted:
    "Visa, Mastercard, JCB, American Express, Diners Club, Discover, 交通系電子マネー, iD, QUICPay, PayPay, 現金",
  areaServed: ["大阪市", "大阪市旭区", "関目高殿", "関目成育", "関目", "城東区", "都島区", "守口市", "東大阪市", "門真市", "寝屋川市"],
  makesOffer: [
    {
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: "増毛エクステ", serviceType: "増毛エクステ" },
      areaServed: "大阪市旭区・関目高殿"
    }
  ]
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "増毛エクステサロンsmily",
  url: siteUrl,
  description: "大阪の増毛エクステ専門サロンsmilyの公式サイトです。",
  inLanguage: "ja-JP"
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [{ "@type": "ListItem", position: 1, name: "ホーム", item: siteUrl }]
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a }
  }))
};

export default function Home() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <header className="sticky top-0 z-40 border-b border-almond/60 bg-cream/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6">
          <a href="#" className="font-serif text-base font-semibold tracking-wide text-walnut md:text-lg">
            増毛エクステサロン<span className="ml-1 text-sage">smily</span>
          </a>
          <nav className="hidden items-center gap-7 text-sm font-medium text-cocoa lg:flex" aria-label="主要メニュー">
            <a href="#cases" className="transition hover:text-walnut">施術事例</a>
            <a href="#price" className="transition hover:text-walnut">料金</a>
            <a href="/norikae" className="transition hover:text-walnut">他店からの乗り換え</a>
            <a href="/blog" className="transition hover:text-walnut">記事</a>
          </nav>
          <a href={bookingUrl} data-cta="booking" className="inline-flex min-h-11 items-center rounded-full bg-walnut px-5 text-sm font-bold text-white transition hover:opacity-90">
            予約ページへ
          </a>
        </div>
      </header>

      {/* 1. ファーストビュー */}
      <section className="relative overflow-hidden px-4 pb-14 pt-10 md:px-6 md:pb-20 md:pt-16">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[1.05fr_0.95fr] md:gap-14">
          <div>
            <p className="inline-flex items-center rounded-full border border-sage/40 bg-white px-4 py-1.5 text-xs font-bold tracking-[0.08em] text-sage">
              大阪・関目エリアの増毛エクステ専門サロン／関目高殿駅 徒歩1分
            </p>
            <h1 className="mt-6 text-[32px] font-semibold leading-[1.4] text-walnut md:text-5xl md:leading-[1.35]">
              分け目も、つむじも。
              <br />
              もっと自然に、もっと気軽に。
            </h1>
            <p className="mt-5 font-serif text-lg leading-relaxed text-cocoa md:text-xl">
              今ある髪を活かす増毛エクステ。
            </p>
            <p className="mt-4 max-w-xl text-base leading-8 text-cocoa">
              高額な契約や回数券は必要ありません。無理なく続けられる料金で、自然なボリュームアップを。完全個室で、カウンセリングから施術までマンツーマンで対応します。
            </p>
            <div className="mt-6 flex max-w-xl flex-wrap gap-3">
              <div className="rounded-2xl border border-almond bg-white px-5 py-3">
                <p className="text-xs font-bold text-cocoa">初回 400本</p>
                <p className="font-serif text-xl font-bold text-walnut">8,000円</p>
              </div>
              <div className="relative rounded-2xl border-2 border-blush bg-white px-5 py-3">
                <span className="absolute -top-3 left-4 rounded-full bg-blush px-3 py-0.5 text-xs font-bold text-white">おすすめ</span>
                <p className="text-xs font-bold text-cocoa">初回 800本</p>
                <p className="font-serif text-xl font-bold text-walnut">13,000円</p>
              </div>
              <div className="rounded-2xl border border-almond bg-white px-5 py-3">
                <p className="text-xs font-bold text-cocoa">料金体系</p>
                <p className="font-serif text-xl font-bold text-walnut">完全都度払い</p>
              </div>
            </div>
            <div className="mt-8 max-w-xl">
              <CTAButtons />
            </div>
            <p className="mt-4 text-sm leading-6 text-cocoa/85">
              口コミ評価 4.93：
              <a href={bookingUrl} className="underline underline-offset-4">Hot Pepper Beauty の口コミを見る</a>
            </p>
          </div>
          <div className="relative mx-auto w-full max-w-[300px] md:max-w-[340px]">
            <div className="absolute -inset-3 rounded-[2.2rem] border border-gold/40" aria-hidden="true" />
            <Image
              src="/smily-main-hero-v2.png"
              alt="分け目・つむじ・前髪に自然なボリュームを。大阪・関目高殿駅すぐの増毛エクステ専門プライベートサロン。"
              width={1536}
              height={1024}
              priority
              sizes="(max-width: 768px) 100vw, 560px"
              className="relative block aspect-[5/8] w-full rounded-[2rem] object-cover object-right shadow-soft"
            />
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-6xl">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-almond bg-almond/70 sm:grid-cols-3 lg:grid-cols-5">
            {trustHighlights.map((item) => (
              <div key={item.label} className="bg-white p-4 md:p-5">
                <p className="text-[11px] font-bold tracking-[0.14em] text-sage">{item.label}</p>
                <p className="mt-1.5 font-serif text-lg font-semibold text-walnut">{item.value}</p>
                <p className="mt-1 text-[13px] leading-5 text-cocoa">{item.note}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-5xl">
          <div className="flex flex-wrap justify-center gap-2">
            {concerns.map((concern) => (
              <span key={concern} className="rounded-full border border-almond/80 bg-white px-4 py-2 text-sm font-semibold text-cocoa">
                {concern}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 2. ビフォーアフター・施術事例 */}
      <section id="cases" className="section-pad bg-white/70">
        <SectionHeading
          eyebrow="Before / After"
          title="ビフォーアフター・施術事例"
          lead="前髪・分け目・つむじの見え方を、部位ごとにご覧いただけます。本数による仕上がりの違いは、事例一覧ページでも紹介しています。"
        />
        <div className="-mx-4 grid gap-5 sm:mx-auto sm:max-w-6xl lg:grid-cols-3">
          {beforeAfterItems.map((item) => (
            <article key={item.title} className="overflow-hidden rounded-none bg-white shadow-sm sm:rounded-2xl">
              <div className="bg-cream p-0 sm:p-2 md:p-3">
                <div className="overflow-hidden rounded-none sm:rounded-xl">
                  <img src={item.imageSrc} alt={item.imageAlt} loading="lazy" className="block h-auto w-full" />
                </div>
              </div>
              <div className="p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-bold text-walnut">{item.title}</h3>
                  <span className="rounded-full bg-linen px-3 py-1 text-xs font-bold text-cocoa">{item.estimate}</span>
                </div>
                <p className="mt-2 text-sm leading-6 text-cocoa">{item.caption}</p>
                <dl className="mt-3 space-y-1 text-sm leading-6 text-cocoa">
                  <div className="flex gap-2"><dt className="font-bold text-walnut">施術時間</dt><dd>{item.time}</dd></div>
                  <div className="flex gap-2"><dt className="font-bold text-walnut">施術料金</dt><dd>{item.price}（初回料金の目安）</dd></div>
                </dl>
                <p className="mt-2 text-xs leading-6 text-cocoa/80">{item.detail}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="mx-auto mt-5 max-w-3xl text-center text-sm leading-6 text-cocoa/85">
          本数や仕上がりは、髪質や状態によって変わります。
          <a href="/cases" className="ml-2 font-bold text-sage underline underline-offset-4">施術事例一覧を見る</a>
        </p>
      </section>

      {/* 3. 料金 */}
      <section id="price" className="section-pad">
        <SectionHeading
          eyebrow="Price"
          title="料金のご案内"
          lead="初回料金だけでなく、通常料金・リペア料金まで先に分かる料金体系です。高額な契約・回数券はなく、完全都度払いです。"
        />
        <div className="mx-auto max-w-4xl overflow-hidden rounded-[1.75rem] border border-almond bg-white shadow-soft">
          <table className="w-full text-left text-base">
            <caption className="px-6 pt-6 text-left text-lg font-bold text-walnut">増毛エクステ装着料金（初回）</caption>
            <thead>
              <tr className="text-sm text-cocoa">
                <th className="px-6 py-3 font-bold">装着本数</th>
                <th className="px-6 py-3 font-bold">施術時間</th>
                <th className="px-6 py-3 text-right font-bold">料金</th>
              </tr>
            </thead>
            <tbody>
              {fittingPrices.map((row) => (
                <tr key={row.count} className={`border-t border-almond/70 ${row.recommended ? "bg-linen/70" : ""}`}>
                  <td className="px-6 py-4 font-bold text-walnut">
                    {row.count}
                    {row.recommended ? <span className="ml-3 rounded-full bg-blush px-3 py-0.5 text-xs font-bold text-white">おすすめ</span> : null}
                  </td>
                  <td className="px-6 py-4 text-cocoa">{row.time}</td>
                  <td className="px-6 py-4 text-right font-serif text-lg font-bold text-walnut">¥{row.price.toLocaleString("ja-JP")}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="px-6 pb-6 pt-2 text-sm leading-6 text-cocoa">
            初回メニューはご新規の女性・平日のご予約が対象です。乗り換え料金・セットメニューは下の料金グループと
            <a href="/price" className="font-bold text-sage underline underline-offset-4">料金ページ</a>
            に掲載しています。
          </p>
        </div>

        <div className="mx-auto mt-8 grid max-w-6xl gap-6 lg:grid-cols-3">
          {menuGroups.map((group) => (
            <section key={group.title} className="rounded-[1.75rem] border border-almond bg-white p-5 shadow-soft">
              <h3 className="text-xl font-bold text-walnut">{group.title}</h3>
              <p className="mt-2 min-h-12 text-sm leading-6 text-cocoa">{group.description}</p>
              <div className="mt-5 space-y-3">
                {group.menus.map((menu) => (
                  <article key={menu.name} className={`rounded-2xl p-4 ${"recommended" in menu && menu.recommended ? "bg-linen ring-1 ring-blush/60" : "bg-cream"}`}>
                    <div className="flex items-start justify-between gap-3">
                      <h4 className="text-sm font-bold leading-6 text-walnut">
                        {menu.name}
                        {"recommended" in menu && menu.recommended ? <span className="ml-2 rounded-full bg-blush px-2 py-0.5 text-[11px] font-bold text-white">おすすめ</span> : null}
                      </h4>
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
      </section>

      {/* 4. 選ばれる理由 */}
      <section className="section-pad bg-linen/65">
        <SectionHeading eyebrow="Reasons" title="smilyが選ばれる理由" lead="適正価格で、安心して長く通える専門サロンを目指しています。" />
        <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason) => (
            <div key={reason.title} className="rounded-2xl bg-white p-6 shadow-sm">
              <span className="mb-4 inline-flex font-serif text-2xl font-bold text-blush">{reason.icon}</span>
              <h3 className="text-lg font-bold text-walnut">{reason.title}</h3>
              <p className="mt-3 text-sm leading-7 text-cocoa">{reason.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. メンテナンス料金・年間維持費 */}
      <section id="maintenance" className="section-pad bg-white/70">
        <SectionHeading
          eyebrow="Maintenance"
          title="メンテナンス料金・年間維持費"
          lead="増毛エクステは、付けた後のメンテナンスまで含めて費用を考えることが大切です。リペア料金と、年間の目安を試算できるシミュレーターをご用意しました。"
        />
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="rounded-[1.75rem] border border-almond bg-white p-6 shadow-soft">
            <h3 className="text-lg font-bold text-walnut">リペア料金</h3>
            <ul className="mt-4 space-y-3">
              {repairPrices.map((row) => (
                <li key={row.name} className="flex items-center justify-between rounded-2xl bg-cream px-5 py-4">
                  <span className="font-bold text-walnut">{row.name}</span>
                  <span className="font-serif text-lg font-bold text-walnut">¥{row.price.toLocaleString("ja-JP")}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm leading-7 text-cocoa">
              リペアは当店で付けた分が対象です。自毛が伸びると結び目が離れるため、1〜2か月ごとが目安です。追加装着（400本8,000円）との組み合わせもできます。
            </p>
            <ul className="mt-5 space-y-2 text-sm font-bold leading-6 text-cocoa">
              <li>・高額な契約は不要です</li>
              <li>・回数券の購入は不要です</li>
              <li>・必要な本数だけ追加できます</li>
            </ul>
          </div>
          <Simulator />
        </div>
      </section>

      {/* 6. 口コミ */}
      <section className="section-pad bg-cream/70">
        <SectionHeading
          eyebrow="Reviews"
          title="お客様の口コミ"
          lead="実際のお客様の感想は、ホットペッパービューティーの口コミ欄に掲載されています。"
        />
        <div className="mx-auto max-w-3xl rounded-[1.75rem] border border-almond bg-white p-8 text-center shadow-soft">
          <p className="text-sm font-bold tracking-[0.14em] text-sage">Hot Pepper Beauty 口コミ評価</p>
          <p className="mt-3 font-serif text-5xl font-bold text-walnut">4.93</p>
          <p className="mt-3 text-base leading-7 text-cocoa">
            他店から乗り換えた方、長く通ってくださっている方など、実際のご感想は口コミ一覧でご確認いただけます。
          </p>
          <a href={bookingUrl} data-cta="booking" className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-walnut px-7 text-sm font-bold text-white transition hover:opacity-90">
            ホットペッパービューティーの口コミを見る
          </a>
        </div>
      </section>

      {/* 7. 乗り換え */}
      <section className="section-pad bg-linen/50">
        <div className="mx-auto max-w-4xl rounded-[1.75rem] border border-almond bg-white p-7 shadow-soft md:p-10">
          <SectionHeading
            eyebrow="Switch"
            title="他店からの乗り換えについて"
            lead="現在のサロンの維持費が高い、高額な回数券や契約に負担を感じている、もっと気軽にメンテナンスしたい。そんな方のご相談を受け付けています。"
          />
          <ul className="space-y-3 text-base leading-7 text-cocoa">
            <li>・乗り換え価格：400本 7,000円／800本 12,000円／1,200本 17,000円（平日・各1,000円OFF）</li>
            <li>・他店で付けたエクステは仕様上、外すことも付け替え（再利用）もできないため、付け替えのタイミングで当店のエクステを新規に付けていく形になります</li>
            <li>・既存のエクステの種類や状態によっては、対応できない場合があります</li>
            <li>・受付はリピーターの方の枠を優先するため、月10名までです</li>
          </ul>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a href="/norikae" className="inline-flex min-h-12 items-center justify-center rounded-full bg-walnut px-6 text-sm font-bold text-white transition hover:opacity-90">
              乗り換え専用ページを見る
            </a>
            <a href={lineUrl} data-cta="line" className="inline-flex min-h-12 items-center justify-center rounded-full bg-line px-6 text-sm font-bold text-white transition hover:opacity-90">
              LINEで無料相談
            </a>
          </div>
        </div>
      </section>

      {/* 8. オーナー紹介 */}
      <section className="section-pad bg-white/65">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-center">
          <div className="overflow-hidden rounded-[1.75rem] border border-almond bg-white shadow-soft">
            <img src="/staff-placeholder.svg" alt="大阪の増毛エクステサロンsmilyのオーナー紹介" loading="lazy" className="block aspect-[4/3] w-full object-cover" />
          </div>
          <div>
            <SectionHeading eyebrow="Owner" title="オーナー紹介・サロンの考え方" />
            <div className="space-y-4 text-base leading-8 text-cocoa">
              <p className="font-serif text-xl font-semibold leading-relaxed text-walnut">{ownerMessage[0]}</p>
              {ownerMessage.slice(1).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <p className="mt-5 text-sm leading-7 text-cocoa/85">
              増毛エクステを、特別な美容から、日常の美容へ。必要なときに気軽に通えて、無理なく続けられる専門サロンでありたいと考えています。
            </p>
          </div>
        </div>
      </section>

      {/* お久しぶりの方へ（既存コンテンツ維持） */}
      <section className="section-pad bg-cream/70">
        <SectionHeading eyebrow="Welcome Back" title="お久しぶりの方へ" lead="以前通っていただいた方も、間が空いてしまって大丈夫です。" />
        <div className="mx-auto max-w-3xl rounded-[1.75rem] border border-almond bg-white p-6 shadow-soft md:p-8">
          <ul className="space-y-3">
            {dormantPoints.map((point) => (
              <li key={point} className="rounded-2xl bg-cream px-5 py-4 text-[15px] font-bold leading-6 text-cocoa">{point}</li>
            ))}
          </ul>
          <p className="mt-5 text-sm leading-7 text-cocoa">ご予約はHPBから。HPBで×の日も、LINEで調整できる場合があります。</p>
          <div className="mt-6"><CTAButtons stacked /></div>
        </div>
      </section>

      {/* 9. 流れ */}
      <section className="section-pad">
        <SectionHeading eyebrow="Flow" title="初回来店から施術までの流れ" />
        <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-3">
          {steps.map(([label, title, text]) => (
            <div key={label} className="rounded-2xl border border-almond bg-white p-6 shadow-sm">
              <p className="text-xs font-bold tracking-[0.18em] text-sage">{label}</p>
              <h3 className="mt-3 text-lg font-bold text-walnut">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-cocoa">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 10. FAQ */}
      <section className="section-pad bg-linen/60">
        <SectionHeading eyebrow="FAQ" title="よくある質問" />
        <div className="mx-auto max-w-4xl space-y-3">
          {faqs.map((faq, index) => (
            <details key={faq.q} open={index < 2} className="group rounded-2xl bg-white p-5 shadow-sm">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-bold text-walnut">
                <span><span className="mr-2 text-sage">Q.</span>{faq.q}</span>
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-cream text-cocoa transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-4 border-t border-almond/70 pt-4 text-[15px] leading-7 text-cocoa">
                <span className="mr-2 font-bold text-blush">A.</span>{faq.a}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* 11. 店舗情報・アクセス */}
      <section className="section-pad bg-white/65">
        <SectionHeading
          eyebrow="Salon"
          title="店舗情報・アクセス"
          lead="大阪市旭区高殿の増毛エクステ専門サロンです。関目高殿駅4番出口から徒歩1分。オートロックは311を呼び出してください。"
        />
        <div className="mx-auto grid max-w-6xl gap-5 lg:grid-cols-[1fr_0.9fr]">
          <dl className="overflow-hidden rounded-[1.75rem] border border-almond bg-white shadow-soft">
            {shopInfo.map(([label, value]) => (
              <div key={label} className="grid gap-2 border-b border-almond/70 px-5 py-4 last:border-b-0 md:grid-cols-[10rem_1fr] md:px-7">
                <dt className="text-sm font-bold text-walnut">{label}</dt>
                <dd className="text-sm leading-7 text-cocoa">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="overflow-hidden rounded-[1.75rem] border border-almond bg-white shadow-soft">
            <iframe src={googleMapEmbedUrl} title="増毛エクステサロンsmilyのGoogleマップ" className="h-full min-h-[320px] w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
        <div className="mx-auto mt-8 max-w-3xl">
          <CTAButtons stacked />
        </div>
      </section>

      {/* 詳しく知りたい方へ（SEO内部リンク） */}
      <section className="section-pad bg-cream/60">
        <SectionHeading eyebrow="Guide" title="増毛エクステを詳しく知りたい方へ" lead="仕組みや本数、リペアについて、もう少し詳しく知りたい方はこちらからご覧ください。" />
        <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-3">
          {seoContentBlocks.map((block) => (
            <a key={block.title} href={block.href} className="group rounded-2xl border border-almond bg-white p-6 shadow-sm transition hover:shadow-soft">
              <h3 className="text-lg font-bold text-walnut">{block.title}</h3>
              <p className="mt-3 text-sm leading-7 text-cocoa">{block.text}</p>
              <span className="mt-4 inline-flex text-sm font-bold text-sage underline underline-offset-4">詳しく読む</span>
            </a>
          ))}
        </div>
      </section>

      {/* 13. おすすめブログ */}
      <section className="section-pad bg-white/70">
        <SectionHeading eyebrow="Blog" title="おすすめ記事" lead="予約前に知っておきたい、料金・本数・乗り換えについての記事です。" />
        <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-3">
          {recommendedBlogLinks.map((post) => (
            <a key={post.href} href={post.href} className="rounded-2xl border border-almond bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-soft">
              <h3 className="text-lg font-bold text-walnut">{post.title}</h3>
              <p className="mt-3 text-sm leading-7 text-cocoa">{post.excerpt}</p>
              <p className="mt-5 text-sm font-bold text-sage">詳しくはこちら</p>
            </a>
          ))}
        </div>
        <p className="mt-8 text-center">
          <a href="/blog" className="font-bold text-sage underline underline-offset-4">記事一覧を見る</a>
        </p>
      </section>

      {/* 12. 最終CTA */}
      <section className="px-4 pb-20 md:px-6">
        <div className="mx-auto max-w-5xl rounded-[2rem] bg-walnut p-7 text-white shadow-soft md:p-10">
          <p className="text-sm font-semibold text-almond">Reserve / Contact</p>
          <h2 className="mt-3 font-serif text-2xl font-bold leading-tight md:text-4xl">まずはLINEで無料相談から</h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-linen">
            本数や仕上がりが分からない方も、気になる部分の写真を送っていただければ目安をお返事します。相談だけで終わっても大丈夫です。
          </p>
          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            <a href={lineUrl} data-cta="line" className="inline-flex min-h-14 items-center justify-center rounded-full bg-line px-6 py-3 text-sm font-bold text-white transition hover:opacity-90">
              LINEで無料相談
            </a>
            <a href={bookingUrl} data-cta="booking" className="inline-flex min-h-14 items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-bold text-walnut transition hover:bg-linen">
              空席確認・WEB予約
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
