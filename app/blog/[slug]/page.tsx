import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { bookingUrl, blogLinks, lineUrl } from "@/lib/site-data";
import { siteUrl } from "@/lib/site-url";

const posts = {
  "about-zoumou-extension": {
    title: "増毛エクステとは？分け目・つむじが気になる方へ",
    metaTitle: "増毛エクステとは？ウィッグとの違い・本数と料金｜大阪のsmily",
    description:
      "自毛1本に人工毛を結ぶ増毛エクステの仕組み、向いている悩み、ウィッグとの違い、本数の目安、初回料金を大阪・関目高殿のsmilyが説明します。",
    intro:
      "増毛エクステは、今ある自毛に人工毛を結び付けて、気になる部分に髪のボリューム感を足す美容メニューです。smilyでは分け目、つむじ、前髪など、気になる場所とご希望の見え方に合わせて本数を相談します。",
    sections: [
      {
        heading: "ウィッグとはどう違う？",
        body: [
          "ウィッグは頭の広い範囲をまとめてカバーできます。増毛エクステは、自毛がある部分に少しずつ付けるため、前髪や分け目など気になる箇所を選んで調整できます。",
          "必要な本数や仕上がりは、自毛の状態とカバーしたい範囲によって変わります。ウィッグには抵抗がある方、まずは一部分だけ自然に整えたい方にも相談しやすい方法です。"
        ]
      },
      {
        heading: "何本付けると変わる？",
        body: [
          "smilyの掲載例では、前髪は400本、分け目は800本、つむじは800〜1200本が相談の目安です。「400本」は人工毛の本数で、自毛400本に付けるという意味ではありません。",
          "たとえば1本の自毛に人工毛を6本結ぶ方法なら、400本は自毛約67本に結ぶ計算です。実際の装着方法や必要本数はカウンセリングで確認します。"
        ]
      },
      {
        heading: "初回料金と所要時間",
        body: [
          "掲載中の女性向け平日メニューは、400本60分8,000円、800本120分13,000円です。来店後に本数を決めたい方向けの初回相談もあります。",
          "初回相談は新規・平日限定です。400本・800本の初回施術メニューは新規・女性限定・平日限定です。適用条件と空き状況は予約画面で確認してください。"
        ]
      },
      {
        heading: "続け方も先に確認",
        body: [
          "自毛が伸びると結び目の位置が変わるため、smilyでは1〜2か月ごとのリペアを案内しています。",
          "最初の料金だけでなく、今後の通い方や予算も含めてご相談ください。大阪市旭区・関目高殿駅徒歩1分の完全予約制サロンで、人目を気にせず相談できます。"
        ]
      }
    ]
  },
  repair: {
    title: "増毛エクステのリペアはいつ必要？",
    metaTitle: "増毛エクステのリペアはいつ？頻度・内容・料金｜smily",
    description:
      "増毛エクステを付けた後のリペアについて。1〜2か月ごとの目安、施術で行うこと、追加装着との違い、smilyの掲載料金を案内します。",
    intro:
      "増毛エクステを付けた自毛が伸びると、結び目も根元から離れていきます。smilyでは、見え方を整える目安として1〜2か月ごとのリペアを案内しています。",
    sections: [
      {
        heading: "リペアでは何をする？",
        body: [
          "伸びた結び目を根元側に戻し、全体の見え方を確認します。必要な場合は人工毛を追加します。",
          "戻す作業と新しい毛を付け足す作業は別なので、予約時には「リペアだけ」か「追加も希望」かを選んでください。"
        ]
      },
      {
        heading: "料金の見方",
        body: [
          "現在の掲載メニューは、リペアのみ8,000円、リペア1時間＋400本追加12,000円、同＋800本追加17,000円、リペア2時間＋400本追加16,000円です。",
          "装着本数や前回からの期間によって必要な時間は変わるため、迷う場合は現在の本数と最後の施術日をLINEでお知らせください。"
        ]
      },
      {
        heading: "他店で付けたエクステは？",
        body: [
          "装着方法と現在の状態を見てご案内します。他店施術の状態によっては、同じ方法でリペアできない場合があります。",
          "大阪で他店からの乗り換えを検討している方は、来店前に状況をお知らせください。平日限定の乗り換えメニューも掲載しています。"
        ]
      }
    ]
  },
  faq: {
    title: "増毛エクステのよくある質問",
    metaTitle: "増毛エクステのよくある質問｜本数・シャンプー・リペア｜smily",
    description:
      "大阪の増毛エクステ専門店smilyによくある質問。前髪・分け目・つむじの本数、シャンプー、リペア、相談予約、他店施術について説明します。",
    intro:
      "大阪市旭区・関目高殿の増毛エクステ専門サロンsmilyへ、初めて相談する前に確認しやすい質問をまとめました。",
    sections: [
      {
        heading: "何本くらい必要ですか？",
        body: [
          "前髪の一部は400本、分け目は800本、つむじは800〜1200本が相談の目安です。自毛の状態と希望する仕上がりで変わるため、カウンセリング時にご案内します。"
        ]
      },
      {
        heading: "シャンプーはできますか？",
        body: [
          "施術後も洗髪できます。結び目を強くこすらず、やさしく洗ってください。普段のケア方法は施術後にも説明します。"
        ]
      },
      {
        heading: "リペアはどのくらいの頻度ですか？",
        body: [
          "1〜2か月ごとを目安にご案内しています。自毛の伸び方や気になる箇所によって調整します。"
        ]
      },
      {
        heading: "ウィッグとの違いは？",
        body: [
          "ウィッグは広い範囲をカバーでき、増毛エクステは自毛がある部分に必要な本数を足せます。希望する範囲や手入れのしやすさで選ぶ方法が変わります。"
        ]
      },
      {
        heading: "相談だけで予約できますか？",
        body: [
          "初回相談は新規・平日限定です。400本・800本の初回施術メニューは新規・女性限定・平日限定です。適用条件と空き枠は予約画面でご確認ください。"
        ]
      },
      {
        heading: "他店で付けたエクステも相談できますか？",
        body: [
          "はい。装着方法と現在の状態を見て、対応できるメニューをご案内します。"
        ]
      },
      {
        heading: "髪や頭皮の原因も相談できますか？",
        body: [
          "増毛エクステは見た目のボリューム感を整える美容メニューです。抜け毛が急に増えた、頭皮に症状があるなど原因についての相談は専門機関へお願いします。"
        ]
      }
    ]
  }
} as const;

type Slug = keyof typeof posts;

export function generateStaticParams() {
  return Object.keys(posts).map((slug) => ({ slug }));
}

type BlogPostProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: BlogPostProps): Promise<Metadata> {
  const { slug } = await params;
  const post = posts[slug as Slug];
  if (!post) {
    return {};
  }

  const path = `/blog/${slug}`;

  return {
    title: post.metaTitle,
    description: post.description,
    alternates: {
      canonical: path
    },
    openGraph: {
      title: post.metaTitle,
      description: post.description,
      url: `${siteUrl}${path}`,
      type: "article",
      siteName: "増毛エクステサロンsmily",
      locale: "ja_JP"
    }
  };
}

export default async function BlogPost({ params }: BlogPostProps) {
  const { slug } = await params;
  const post = posts[slug as Slug];
  if (!post) {
    notFound();
  }

  const relatedPosts = blogLinks.filter((link) => link.href !== `/blog/${slug}`);
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "ホーム", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "増毛エクステ関連記事", item: `${siteUrl}/blog` },
      { "@type": "ListItem", position: 3, name: post.title, item: `${siteUrl}/blog/${slug}` }
    ]
  };

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    inLanguage: "ja-JP",
    mainEntityOfPage: `${siteUrl}/blog/${slug}`,
    publisher: {
      "@type": "Organization",
      name: "増毛エクステサロンsmily",
      url: siteUrl
    }
  };

  return (
    <main className="bg-cream px-4 py-12 text-walnut md:px-6 md:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <article className="mx-auto max-w-3xl rounded-[1.75rem] border border-almond bg-white p-6 shadow-soft md:p-10">
        <nav className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-bold text-sage" aria-label="ページ移動">
          <a href="/" className="underline underline-offset-4">smilyトップへ戻る</a>
          <a href="/blog" className="underline underline-offset-4">記事一覧へ戻る</a>
        </nav>
        <h1 className="mt-6 text-3xl font-bold leading-tight md:text-4xl">{post.title}</h1>
        <p className="mt-5 text-base leading-8 text-cocoa">{post.intro}</p>

        <div className="mt-8 space-y-8">
          {post.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-xl font-bold leading-8 text-walnut">{section.heading}</h2>
              <div className="mt-3 space-y-4 text-sm leading-8 text-cocoa md:text-base">
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-10 rounded-2xl bg-cream p-5">
          <p className="text-sm font-bold text-walnut">大阪で増毛エクステを相談する</p>
          <p className="mt-2 text-sm leading-7 text-cocoa">
            関目高殿駅徒歩1分の増毛エクステサロンsmilyで、気になる部分を相談しながら本数を決められます。
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <a href={bookingUrl} className="inline-flex min-h-12 items-center justify-center rounded-full bg-walnut px-6 text-sm font-bold text-white">
              空席確認・予約する
            </a>
            <a href={lineUrl} className="inline-flex min-h-12 items-center justify-center rounded-full border border-cocoa/25 bg-white px-6 text-sm font-bold text-cocoa">
              LINEで相談する
            </a>
          </div>
        </div>

        <nav className="mt-8 border-t border-almond pt-6" aria-label="関連記事">
          <p className="text-sm font-bold text-walnut">関連記事</p>
          <div className="mt-3 grid gap-3">
            {relatedPosts.map((link) => (
              <a key={link.href} href={link.href} className="rounded-2xl border border-almond bg-white p-4 text-sm font-bold text-sage">
                {link.title}
              </a>
            ))}
          </div>
        </nav>
      </article>
    </main>
  );
}
