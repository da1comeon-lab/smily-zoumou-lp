import type { Metadata } from "next";
import { SectionHeading } from "@/components/SectionHeading";
import { lineUrl, shopInfo } from "@/lib/site-data";
import { siteUrl } from "@/lib/site-url";

const pageTitle = "求人｜増毛エクステ施術スタッフ募集（週2〜3日・業務委託50%）｜大阪・関目高殿 smily";
const pageDescription =
  "増毛エクステ専門サロンsmilyの施術スタッフ募集。週2〜3日からOK、業務委託で売上の50%を支給、推定時給2,500円。スクール（技術研修）込みで、美容師免許は不要、未経験から始められます。研修期間中は報酬なし、その代わり有料級の研修を無料で受講できます。大阪市旭区・関目高殿、完全個室1席のサロンです。応募・相談はLINEで。";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: "/recruit"
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `${siteUrl}/recruit`,
    siteName: "増毛エクステサロンsmily",
    type: "website",
    locale: "ja_JP"
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription
  }
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "求人（施術スタッフ募集）", item: `${siteUrl}/recruit` }
  ]
};

const badges = [
  "週2〜3日〜OK",
  "業務委託・売上の50%を支給",
  "推定時給 2,500円",
  "スクール（技術研修）込み・美容師免許不要"
];

const conditions = [
  ["雇用形態", "業務委託"],
  ["報酬", "売上の50%を支給（推定時給2,500円。施術本数・売上により変動します）"],
  ["勤務日数", "週2〜3日〜OK"],
  ["営業時間", "10:00〜20:00（完全予約制のため、予約がある日のみ営業）"],
  ["勤務地", "増毛エクステ専門サロン SMILY（大阪市旭区高殿4丁目22-22 311、関目高殿）"],
  ["応募資格", "美容師免許は不要。未経験から始められます"],
  ["研修", "スクール（技術研修）込み。研修期間中は報酬なし、その代わり有料級の研修を無料で受講できます"]
];

function LineCta({ location }: { location: string }) {
  return (
    <a
      href={lineUrl}
      data-cta="line"
      data-cta-location={location}
      className="inline-flex min-h-14 items-center justify-center rounded-full bg-line px-6 py-3 text-sm font-bold text-white shadow-soft transition hover:opacity-90 focus:outline-none focus:ring-4 focus:ring-line/30"
    >
      LINEで応募・相談する
    </a>
  );
}

export default function RecruitPage() {
  return (
    <main className="pb-24 md:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="relative overflow-hidden px-4 pb-16 pt-5 md:px-6 md:pb-24">
        <div className="mx-auto max-w-4xl pt-7 md:pt-12">
          <p className="text-xs font-bold tracking-[0.14em] text-sage">大阪・関目高殿｜施術スタッフ募集</p>
          <h1 className="mt-3 text-3xl font-bold leading-snug text-walnut md:text-4xl">
            増毛エクステの施術スタッフを募集しています
          </h1>
          <p className="mt-4 text-[15px] leading-8 text-cocoa md:text-base">
            smilyは、大阪市旭区・関目高殿の増毛エクステ専門サロンです。完全個室・セット面1席で、最初から最後まで1人のお客様と向き合うマンツーマン施術を行っています。このサロンで一緒に施術を担当してくださる方を募集します。
          </p>
          <p className="mt-4 text-[15px] leading-8 text-cocoa md:text-base">
            技術は、当店のスクール（技術研修）で学べます。美容師免許は不要で、未経験から始められます。まずはLINEで、お気軽にご相談ください。
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {badges.map((badge) => (
              <div key={badge} className="rounded-2xl border border-almond bg-white/90 px-5 py-4 text-sm font-bold text-cocoa shadow-sm">
                {badge}
              </div>
            ))}
          </div>
          <div className="mt-6 max-w-md">
            <LineCta location="recruit-hero" />
          </div>
        </div>
      </section>

      <section className="section-pad bg-white/70">
        <SectionHeading
          eyebrow="Conditions"
          title="募集条件"
          lead="条件の詳細や勤務日数の相談は、LINEでお問い合わせください。"
        />
        <div className="mx-auto max-w-4xl overflow-x-auto rounded-[1.75rem] border border-almond bg-white shadow-soft">
          <table className="w-full min-w-[560px] text-left text-sm">
            <tbody>
              {conditions.map(([label, value]) => (
                <tr key={label} className="border-b border-almond/60 last:border-b-0">
                  <th className="w-32 px-5 py-4 align-top font-bold text-walnut">{label}</th>
                  <td className="px-5 py-4 leading-7 text-cocoa">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mx-auto mt-8 max-w-4xl rounded-[1.75rem] border border-almond bg-cream p-6 md:p-8">
          <h3 className="text-lg font-bold text-walnut">収入のイメージ</h3>
          <p className="mt-3 text-sm leading-8 text-cocoa md:text-base">
            当店の施術は、1件あたり平均約2時間、客単価は平均12,000円ほどです。報酬は売上の50%支給で、時給に換算した推定は2,500円です。
          </p>
          <p className="mt-3 text-xs leading-6 text-cocoa/75">
            ※推定時給は目安です。実際の報酬は、施術する本数や売上によって変動します。条件の詳細は面談時にご説明します。
          </p>
          <p className="mt-3 text-xs leading-6 text-cocoa/75">
            ※推定時給2,500円の根拠：2026年11月の店主の実績（SALON BOARD集計）をもとに、売上70万円のモデルで業務委託50%として換算すると、施術時間だけを分母にした場合は時給約3,000円、予約のない時間を含む拘束時間ベースでは約2,300円でした。推定時給2,500円は、その間を取った控えめな目安として提示しています。
          </p>
        </div>
      </section>

      <section className="section-pad bg-cream/70">
        <SectionHeading
          eyebrow="Who"
          title="こんな方に向いています"
          lead="店主の休みの日をカバーする働き方が中心です。"
        />
        <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-3">
          {[
            {
              title: "店主の休みの日をカバーしたい方",
              body: "当店は、店主1人で施術を行う日が中心です。店主が休みの日に、入っている予約分を担当していただける方を探しています。"
            },
            {
              title: "予約のある時間だけ働きたい方",
              body: "完全予約制・1席のサロンです。予約が入っている時間に合わせてサロンで施術し、予約のない時間に拘束されることのない働き方です。"
            },
            {
              title: "サロンの近くにお住まいの方",
              body: "近隣にお住まいなら、予約と予約の合間に帰宅して、家事や休憩をすることもできます。家庭の合間に、パート感覚で働きたい方に向いています。"
            }
          ].map((item) => (
            <div key={item.title} className="rounded-[1.75rem] border border-almond bg-white p-6 shadow-soft">
              <h3 className="text-base font-bold text-walnut">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-cocoa">{item.body}</p>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-6 max-w-4xl text-sm leading-7 text-cocoa">
          週2〜3日から相談できます。勤務日や時間の組み方は、ご都合に合わせてLINEでご相談ください。
        </p>
      </section>

      <section className="section-pad bg-white/70">
        <SectionHeading
          eyebrow="Training"
          title="研修（スクール）について"
          lead="未経験の方は、当店の増毛エクステスクールで技術を学んでから施術に入ります。"
        />
        <div className="mx-auto max-w-4xl space-y-4 text-[15px] leading-8 text-cocoa md:text-base">
          <p>
            増毛エクステの技術は、2種類の結び方が基本です。研修では、その結び方を正確に、速く結べるようになるまで練習します。研修期間中は報酬はありませんが、その代わり、本来は有料の研修を無料で受講できます。
          </p>
          <p>
            カリキュラムや進め方は、スクールのページにまとめています。
          </p>
          <p>
            <a href="/school" className="font-bold text-sage underline underline-offset-4">
              増毛エクステスクールのページを見る
            </a>
          </p>
        </div>
      </section>

      <section className="section-pad bg-cream/70">
        <SectionHeading eyebrow="Salon" title="勤務地・サロンについて" />
        <div className="mx-auto max-w-4xl overflow-x-auto rounded-[1.75rem] border border-almond bg-white shadow-soft">
          <table className="w-full min-w-[560px] text-left text-sm">
            <tbody>
              {shopInfo
                .filter(([label]) => ["店舗名", "住所", "アクセス", "営業時間", "定休日", "席数"].includes(label))
                .map(([label, value]) => (
                  <tr key={label} className="border-b border-almond/60 last:border-b-0">
                    <th className="w-32 px-5 py-4 align-top font-bold text-walnut">{label}</th>
                    <td className="px-5 py-4 leading-7 text-cocoa">{value}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
        <p className="mx-auto mt-4 max-w-4xl text-sm leading-7 text-cocoa">
          セット面1席の完全個室で、担当が変わらないマンツーマン施術です。他のお客様と顔を合わせることはありません。
        </p>
      </section>

      <section className="section-pad bg-white/70">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-2xl font-semibold leading-snug text-walnut md:text-3xl">まずはLINEでご相談ください</h2>
          <p className="mt-4 text-sm leading-8 text-cocoa md:text-base">
            「週何日から働ける？」「未経験でも大丈夫？」など、応募前の疑問だけでも大丈夫です。勤務日数や研修の進め方は、ご相談のうえで決めます。
          </p>
          <div className="mx-auto mt-6 max-w-md">
            <LineCta location="recruit-bottom" />
          </div>
        </div>
      </section>
    </main>
  );
}
