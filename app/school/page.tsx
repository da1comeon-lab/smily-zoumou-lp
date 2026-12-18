import type { Metadata } from "next";
import { SectionHeading } from "@/components/SectionHeading";
import { lineUrl } from "@/lib/site-data";
import { siteUrl } from "@/lib/site-url";

const pageTitle = "増毛エクステスクール｜技術と経営ノウハウを学ぶ｜大阪・関目高殿 smily";
const pageDescription =
  "増毛エクステの「技術」と「経営ノウハウ」の両方を教えるスクール。技術は2種類の結び方が基本で、シンプルで習得しやすいのが特徴です。講習→1週間の自主練習→約1時間のフォローアップという短期の流れで、まつエクサロンやエステサロンのサブメニュー導入にもおすすめです。カリキュラム・受講料の詳細はLINEでお問い合わせください。";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: "/school"
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `${siteUrl}/school`,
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
    { "@type": "ListItem", position: 2, name: "増毛エクステスクール", item: `${siteUrl}/school` }
  ]
};

const faqItems = [
  {
    question: "美容師免許は必要ですか？",
    answer:
      "増毛エクステの装着のみを行う場合は、美容師免許は不要です。なお、カットなど美容師の業務にあたる施術を行う場合は別途ご確認ください。"
  },
  {
    question: "未経験でも受講できますか？",
    answer:
      "はい。講習で結び方2種類の基礎から学び、その後の自主練習とフォローアップで正確さと仕上がりをチェックしながら進める流れです。未経験の方も、この流れに沿って進められます。"
  },
  {
    question: "場所はどこですか？",
    answer: "講習は、大阪市旭区高殿の当サロンで行います。"
  },
  {
    question: "日程・期間はどうなっていますか？",
    answer:
      "進め方は、講習 → 自主練習1週間 → フォローアップ約1時間、という流れです。日程は個別に調整しますので、希望時期をLINEでご相談ください。"
  },
  {
    question: "仕事や既存サロンの営業をしながらでも受講できますか？",
    answer:
      "はい。講習のあとはご自身のペースで自主練習を進める短期・低負担の進め方なので、仕事や既存サロンの営業と両立しやすい内容です。"
  },
  {
    question: "受講料はいくらですか？",
    answer: "受講料はLINEでご案内します。まずはLINEでお問い合わせください。"
  }
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer }
  }))
};

const techCurriculum = [
  {
    title: "2種類の結び方の習得",
    body: "増毛エクステの結び方は2種類だけです。まずはこの2種類を、正しい形で結べるようになるところから始めます。"
  },
  {
    title: "正確さと速さのトレーニング",
    body: "正確に、速く結べるかが仕上がりと施術時間を左右します。本数ごとの施術時間の目安と、正確さのチェック基準を持って練習します。"
  },
  {
    title: "カウンセリングと見極め",
    body: "分け目・つむじ・前髪など部位ごとの見方と、お客様の毛質・状態の判断。何本付けるかを決めるためのカウンセリングの進め方を学びます。"
  },
  {
    title: "デザイン設計",
    body: "気になる部分だけを自然に整えるための、本数と配置の設計の考え方です。"
  },
  {
    title: "リペア技術",
    body: "自毛が伸びたあとのリペアの進め方。自店で付けた分と、他店で付けた分への対応の違いも扱います。"
  },
  {
    title: "衛生管理・道具の扱い",
    body: "道具の扱いと衛生管理の基本。お客様に安心して受けていただくための土台です。"
  },
  {
    title: "トラブル対応",
    body: "持ちが悪いと感じられたときの原因の切り分け方と、クレーム対応の考え方を学びます。"
  }
];

const businessCurriculum = [
  {
    title: "価格設定の考え方",
    body: "本数ごとの価格と、リペア料金の組み立て方。安売りに寄らない価格設計の考え方です。"
  },
  {
    title: "集客",
    body: "ホットペッパービューティーやGoogle口コミなど、サロン集客の実際の進め方を扱います。"
  },
  {
    title: "リピートの仕組み",
    body: "増毛エクステはリペアで続くメニューです。次回予約の取り方と、リペア周期を前提にしたリピートの仕組みを作ります。"
  },
  {
    title: "サブメニュー導入設計",
    body: "まつエクサロンやエステサロンで、既存のお客様へどう提案するか。メニュー表・料金表の作り方まで含めて設計します。"
  },
  {
    title: "写真の撮り方・見せ方",
    body: "施術事例の写真の撮り方と、無理のない見せ方。集客に直結する部分です。"
  },
  {
    title: "収支モデルの考え方",
    body: "月売上と経費の内訳から、いくら残るのかを計算する考え方。当店（1席サロン）の実例をもとに、数字の見方を学びます。"
  },
  {
    title: "ホームページとAI活用",
    body: "当店のホームページは、AI（MuseやChatGPT）を使って無料で作成・運用しています。お金をかけない集客の土台の作り方として、その方法も扱います。"
  }
];

const flowSteps = [
  {
    step: "STEP 1",
    title: "講習で、結び方2種を習得",
    body: "講習で2種類の結び方を学びます。技術自体はシンプルなので、ここで形を覚えることに集中できます。"
  },
  {
    step: "STEP 2",
    title: "1週間の自主練習",
    body: "正確さと速さは、自主練習で身につけるものです。ご自身のペースで練習できるので、既存サロンの営業と両立しやすい進め方です。"
  },
  {
    step: "STEP 3",
    title: "約1時間のフォローアップ",
    body: "自主練習のあと、約1時間のフォローアップで正確さと仕上がりをチェックします。短期間・低負担で導入まで進められます。"
  }
];

function LineCta({ location, label }: { location: string; label: string }) {
  return (
    <a
      href={lineUrl}
      data-cta="line"
      data-cta-location={location}
      className="inline-flex min-h-14 items-center justify-center rounded-full bg-line px-6 py-3 text-sm font-bold text-white shadow-soft transition hover:opacity-90 focus:outline-none focus:ring-4 focus:ring-line/30"
    >
      {label}
    </a>
  );
}

export default function SchoolPage() {
  return (
    <main className="pb-24 md:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <section className="relative overflow-hidden px-4 pb-16 pt-5 md:px-6 md:pb-24">
        <div className="mx-auto max-w-4xl pt-7 md:pt-12">
          <p className="text-xs font-bold tracking-[0.14em] text-sage">大阪・関目高殿｜増毛エクステスクール</p>
          <h1 className="mt-3 text-3xl font-bold leading-snug text-walnut md:text-4xl">
            技術と、経営ノウハウの両方を教える増毛エクステスクール
          </h1>
          <p className="mt-4 text-[15px] leading-8 text-cocoa md:text-base">
            正直にお伝えすると、増毛エクステの技術自体はシンプルです。結び方は2種類だけで、感覚としては靴紐を結ぶような単純なものです。だからこそ当店のスクールでは、技術を複雑に見せるのではなく、「正確に、速く結べること」と「メニューとして売る仕組み」の両方を教えます。
          </p>
          <p className="mt-4 text-[15px] leading-8 text-cocoa md:text-base">
            技術はシンプル。だからこそ、正確さ・速さと、売る仕組みで差がつきます。
          </p>
          <div className="mt-6 max-w-md">
            <LineCta location="school-hero" label="LINEでカリキュラム・受講料を聞く" />
          </div>
          <p className="mt-3 text-xs leading-6 text-cocoa/75">
            カリキュラムの詳細、受講期間・受講料は、LINEでお問い合わせください。
          </p>
        </div>
      </section>

      <section className="section-pad bg-white/70">
        <SectionHeading
          eyebrow="For Salons"
          title="まつエクサロン・エステサロンのサブメニューにおすすめです"
          lead="増毛エクステは、既存サロンのサブメニューとして導入しやすいメニューです。"
        />
        <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-3">
          {[
            {
              title: "既存のお客様に提案できる",
              body: "まつエクやエステに通うお客様は、美容への関心が高い層です。髪のボリュームの悩みに、そのまま同じサロンで応えられるメニューが増えます。"
            },
            {
              title: "客単価を上げる選択肢になる",
              body: "当店の施術は1件あたり平均約2時間、客単価は平均12,000円ほどです。既存メニューに増毛エクステが加わることで、1回の来店あたりの単価を上げる選択肢になります。"
            },
            {
              title: "リピートにつながる",
              body: "増毛エクステは、自毛の伸びに合わせてリペアで続けるメニューです。一度きりで終わらず、来店が続く仕組みを作れます。"
            }
          ].map((item) => (
            <div key={item.title} className="rounded-[1.75rem] border border-almond bg-white p-6 shadow-soft">
              <h3 className="text-base font-bold text-walnut">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-cocoa">{item.body}</p>
            </div>
          ))}
        </div>
        <div className="mx-auto mt-8 max-w-4xl rounded-[1.75rem] border border-almond bg-cream p-6 md:p-8">
          <h3 className="text-lg font-bold text-walnut">収益のイメージ（当店の場合）</h3>
          <p className="mt-3 text-sm leading-8 text-cocoa md:text-base">
            当店では、施術1件あたり平均約2時間、客単価は平均12,000円ほどです。1日2件の施術で、売上は約24,000円が目安になります。
          </p>
          <p className="mt-3 text-xs leading-6 text-cocoa/75">
            ※当店での平均値をもとにした目安です。実際の売上は、本数・価格設定・集客状況によって変わります。
          </p>
        </div>
      </section>

      <section className="section-pad bg-cream/70">
        <SectionHeading
          eyebrow="Merits"
          title="増毛エクステというメニューの特徴"
        />
        <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-3">
          {[
            {
              title: "メインターゲットは40代〜の女性",
              body: "髪の変化を感じ始める40代以降の女性が中心のメニューです。落ち着いた年代のお客様が多く、長く付き合える関係を作りやすい分野です。"
            },
            {
              title: "ライバルが少ない",
              body: "増毛エクステを扱うサロンは、まつエクやエステに比べてまだ少ないのが現状です。早く始めること自体が、地域での差別化になります。"
            },
            {
              title: "客層が良い",
              body: "店主の実感として、客層の良さはこの仕事の大きな魅力の一つです。悩みに寄り添うメニューだからこそ、信頼関係を築きやすい仕事です。"
            }
          ].map((item) => (
            <div key={item.title} className="rounded-[1.75rem] border border-almond bg-white p-6 shadow-soft">
              <h3 className="text-base font-bold text-walnut">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-cocoa">{item.body}</p>
            </div>
          ))}
        </div>
        <div className="mx-auto mt-8 max-w-4xl overflow-x-auto rounded-[1.75rem] border border-almond bg-white shadow-soft">
          <table className="w-full min-w-[480px] text-left text-sm">
            <thead>
              <tr className="border-b border-almond bg-cream text-walnut">
                <th className="px-5 py-4 font-bold" colSpan={2}>1席サロンの収支モデル（当店の例）</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["月の売上", "700,000円"],
                ["家賃", "50,000円"],
                ["通信費・光熱費", "10,000円"],
                ["材料代（売上の10%）", "70,000円"],
                ["広告費", "40,000円"],
                ["経費合計", "170,000円"],
                ["経費を引いた残り", "約530,000円"]
              ].map(([label, value]) => (
                <tr key={label} className="border-b border-almond/60 last:border-b-0">
                  <th className="px-5 py-4 font-bold text-walnut">{label}</th>
                  <td className="px-5 py-4 text-right text-cocoa">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mx-auto mt-4 max-w-4xl text-xs leading-6 text-cocoa/75">
          ※当店（1席サロン）の実例をもとにした目安です。売上や経費は、地域・価格設定・集客状況によって変わります。経営編では、この内訳の作り方と考え方を扱います。
        </p>
        <div className="mx-auto mt-10 max-w-4xl overflow-x-auto rounded-[1.75rem] border border-almond bg-white shadow-soft">
          <table className="w-full min-w-[480px] text-left text-sm">
            <thead>
              <tr className="border-b border-almond bg-cream text-walnut">
                <th className="px-5 py-4 font-bold" colSpan={2}>2026年11月の実績（店主・SALON BOARD集計）</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["出勤日数", "18日（フル15日＋短縮3日）"],
                ["予約件数（有効分のみ）", "57件"],
                ["施術時間", "115.5時間"],
                ["拘束時間（受付枠ベース）", "151.5時間"]
              ].map(([label, value]) => (
                <tr key={label} className="border-b border-almond/60 last:border-b-0">
                  <th className="px-5 py-4 font-bold text-walnut">{label}</th>
                  <td className="px-5 py-4 text-right text-cocoa">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mx-auto mt-4 max-w-4xl text-sm leading-7 text-cocoa">
          拘束時間のうち施術が占める割合は約76%でした。この実績に、上の収支モデルの月売上70万円を当てはめて計算すると、客単価は約12,300円、施術1時間あたりの売上は約6,060円になります。
        </p>
        <p className="mx-auto mt-4 max-w-4xl text-sm leading-7 text-cocoa">
          予約57件を出勤18日で割ると、1日あたり約3件です。件数自体は多くありませんが、客単価（平均約12,000円）があるため、月売上70万円のモデルが成り立っています。客入り（件数）が少なくても、客単価で成り立つビジネスというのが、このメニューの実績ベースの特徴です。
        </p>
        <p className="mx-auto mt-2 max-w-4xl text-xs leading-6 text-cocoa/75">
          ※実績は、2026年11月の店主の予約・スケジュールをSALON BOARDで集計したものです。拘束時間は受付枠ベースで、休憩は差し引いていません。売上は収支モデルの70万円を使った換算で、実績そのものではありません。
        </p>
        <div className="mx-auto mt-8 max-w-4xl rounded-[1.75rem] border border-almond bg-cream p-6 md:p-8">
          <h3 className="text-lg font-bold text-walnut">机上の理論値（実績の比率で計算した目安）</h3>
          <p className="mt-3 text-sm leading-8 text-cocoa md:text-base">
            11月の実績の比率（施術比率 約76%、施術1時間あたりの売上 約6,060円）を、月22日勤務・1日10時間拘束（月220時間）という前提に当てはめると、施術時間は約168時間、月売上は約102万円、経費約20万円を引いた差し引きは約82万円という計算になります。実績ベースのモデル（月売上70万円・差し引き約53万円）と比べるための、計算上の目安としてご覧ください。
          </p>
          <p className="mt-3 text-xs leading-6 text-cocoa/75">
            ※あくまで机上の理論値です。前提（施術比率・時間あたりの売上・稼働日数）が変われば結果も変わります。収入をお約束するものではありません。
          </p>
        </div>
        <div className="mx-auto mt-10 max-w-4xl overflow-x-auto rounded-[1.75rem] border border-almond bg-white shadow-soft">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="border-b border-almond bg-cream text-walnut">
                <th className="px-5 py-4 font-bold">装着本数</th>
                <th className="px-5 py-4 font-bold">当店（smily）</th>
                <th className="px-5 py-4 font-bold">大阪の平均</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["400本", "8,000円", "約20,800円（4店の平均）"],
                ["800本", "13,000円", "約40,400円（4店の平均）"],
                ["1,200本", "18,000円", "約30,500円（2店の平均・参考）"],
                ["2,000本", "28,000円", "約77,900円（3店の平均）"]
              ].map(([count, smily, avg]) => (
                <tr key={count} className="border-b border-almond/60 last:border-b-0">
                  <th className="px-5 py-4 font-bold text-walnut">{count}</th>
                  <td className="px-5 py-4 font-bold text-cocoa">{smily}</td>
                  <td className="px-5 py-4 text-cocoa">{avg}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mx-auto mt-4 max-w-4xl text-sm leading-7 text-cocoa">
          当店の平均客単価は12,000円ほどです。大阪の平均と比べると、当店はかなり価格を抑えて運営しています。経営編では、価格を抑えても成り立つ運営の組み立て方と、地域の平均価格を踏まえた価格設定の考え方の両方を扱います。
        </p>
        <p className="mx-auto mt-2 max-w-4xl text-xs leading-6 text-cocoa/75">
          ※2026年12月に、大阪の増毛エクステ取扱サロンの公式サイト等で公開されている通常料金（税込）を調べた平均です。初回限定価格・回数券価格は除いて算出しています。当店の料金は初回価格です。店舗数は本数ごとに異なります（400本・800本は4店、1,200本は2店、2,000本は3店）。
        </p>
        <div className="mx-auto mt-10 max-w-4xl rounded-[1.75rem] border border-almond bg-white p-6 shadow-soft md:p-8">
          <h3 className="text-lg font-bold text-walnut">初期費用の目安</h3>
          <p className="mt-3 text-sm leading-8 text-cocoa md:text-base">
            設備は最低限、鏡・リクライニングチェア・スツール（キャスター付き）の3点があれば立ち上げられます。既存サロンの場合は、今ある施術スペースにこの3点を加える形で始められます。
          </p>
          <p className="mt-3 text-sm leading-8 text-cocoa md:text-base">
            エクステの初期在庫は、カラー6色（2・4・6・8・12・33）×2タイプ（4本タイプ・6本タイプ）×各5,000本が目安です。仕入れは1,000本あたり1,800円のため、1種9,000円×12種で、合計108,000円になります。
          </p>
        </div>
      </section>

      <section className="section-pad bg-white/70">
        <SectionHeading
          eyebrow="Curriculum"
          title="カリキュラム"
          lead="技術編で「正確に、速く」を身につけ、経営編で「売る仕組み」まで作ります。"
        />
        <div className="mx-auto max-w-5xl">
          <h3 className="text-xl font-bold text-walnut">技術編</h3>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {techCurriculum.map((item, i) => (
              <div key={item.title} className="rounded-[1.75rem] border border-almond bg-white p-6 shadow-soft">
                <p className="text-xs font-bold tracking-[0.14em] text-sage">技術 {i + 1}</p>
                <h4 className="mt-2 text-base font-bold text-walnut">{item.title}</h4>
                <p className="mt-2 text-sm leading-7 text-cocoa">{item.body}</p>
              </div>
            ))}
          </div>
          <h3 className="mt-12 text-xl font-bold text-walnut">経営編</h3>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {businessCurriculum.map((item, i) => (
              <div key={item.title} className="rounded-[1.75rem] border border-almond bg-white p-6 shadow-soft">
                <p className="text-xs font-bold tracking-[0.14em] text-sage">経営 {i + 1}</p>
                <h4 className="mt-2 text-base font-bold text-walnut">{item.title}</h4>
                <p className="mt-2 text-sm leading-7 text-cocoa">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-cream/70">
        <SectionHeading
          eyebrow="Flow"
          title="スクールの進め方"
          lead="講習→自主練習→フォローアップという、短期・低負担の流れです。店主自身も、同じ流れで習得しました。"
        />
        <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-3">
          {flowSteps.map((item) => (
            <div key={item.step} className="rounded-[1.75rem] border border-almond bg-white p-6 shadow-soft">
              <p className="text-xs font-bold tracking-[0.14em] text-sage">{item.step}</p>
              <h3 className="mt-2 text-base font-bold text-walnut">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-cocoa">{item.body}</p>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-6 max-w-4xl text-sm leading-7 text-cocoa">
          受講期間（日数・時間数）と受講料は、内容に合わせてご案内します。まずはLINEでお問い合わせください。
        </p>
      </section>

      <section className="section-pad bg-white/70">
        <SectionHeading
          eyebrow="Who"
          title="こんな方に"
        />
        <div className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2">
          {[
            "増毛エクステで開業を目指す方",
            "既存サロンへのメニュー導入を考える方",
            "まつエクサロン・エステサロンで新しいメニューを探している方",
            "当店で働きながら技術を身につけたい方（求人）"
          ].map((text) => (
            <div key={text} className="rounded-2xl border border-almond bg-white px-5 py-4 text-sm font-bold leading-7 text-cocoa shadow-sm">
              {text}
            </div>
          ))}
        </div>
        <p className="mx-auto mt-6 max-w-4xl text-sm leading-7 text-cocoa">
          独立や自店への導入を目指す方はこのスクールが対象です。当店で働きたい方は、求人ページをご覧ください。
        </p>
        <p className="mx-auto mt-3 max-w-4xl text-sm leading-7 text-cocoa">
          当店で働く場合は、スクールを無料で受講できる求人もご用意しています。
          <a href="/recruit" className="font-bold text-sage underline underline-offset-4">
            求人ページはこちら
          </a>
        </p>
      </section>

      <section className="section-pad bg-cream/70">
        <SectionHeading eyebrow="FAQ" title="よくある質問" />
        <div className="mx-auto max-w-4xl space-y-4">
          {faqItems.map((item) => (
            <div key={item.question} className="rounded-[1.75rem] border border-almond bg-white p-6 shadow-soft">
              <h3 className="text-base font-bold text-walnut">{item.question}</h3>
              <p className="mt-3 text-sm leading-7 text-cocoa">{item.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-pad bg-white/70">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-2xl font-semibold leading-snug text-walnut md:text-3xl">カリキュラム・受講料はLINEでお問い合わせください</h2>
          <p className="mt-4 text-sm leading-8 text-cocoa md:text-base">
            開業の相談、既存サロンへの導入の相談など、状況に合わせてご案内します。
          </p>
          <div className="mx-auto mt-6 max-w-md">
            <LineCta location="school-bottom" label="LINEで問い合わせる" />
          </div>
        </div>
      </section>
    </main>
  );
}
