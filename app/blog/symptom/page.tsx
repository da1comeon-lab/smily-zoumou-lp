import type { Metadata } from "next";
import { symptomHubs } from "@/lib/site-data";

const ageGuides = [
  {
    age: "40代",
    href: "/blog/ikumo-40s-thinning-hair",
    forWhom: "分け目やボリュームが気になり始めた方に",
    text: "女性が薄毛を気になりだすのは平均41歳前後とも言われます。気づいたときに確認したいことと、対応の順番をまとめました。",
    accent: "#a98a68",
    tint: "#f7f1e6"
  },
  {
    age: "50代",
    href: "/blog/ikumo-50s-thinning-hair",
    forWhom: "閉経前後で進んできたと感じる方に",
    text: "相談が一段と増える年代です。ガイドラインに基づく選択肢と、年単位で無理なく続けるための考え方を整理しました。",
    accent: "#7d8471",
    tint: "#eff1e9"
  },
  {
    age: "60代",
    href: "/blog/ikumo-60s-thinning-hair",
    forWhom: "今の髪と無理なく付き合いたい方に",
    text: "白髪染めとの両立や、ウィッグ以外の選択肢まで。この年代の現実に合わせて、背伸びしない続け方をまとめました。",
    accent: "#8a7f6d",
    tint: "#f2efe8"
  }
];

export const metadata: Metadata = {
  title: "髪のお悩みガイド｜症状から探す・大阪のsmily",
  description:
    "分け目・つむじ・前髪・抜け毛・フケや乾燥など、気になる症状ごとに「考えられること」「根拠のある選択肢」「見た目を整える方法」「受診の目安」をまとめた「髪のお悩みガイド」の入口ページです。40代・50代・60代の年代別記事への入口もあります。",
  alternates: {
    canonical: "/blog/symptom"
  }
};

export default function SymptomIndex() {
  return (
    <main className="bg-cream px-4 py-12 text-walnut md:px-6 md:py-16">
      <div className="mx-auto max-w-5xl">
        <a href="/blog" className="text-sm font-bold text-sage underline underline-offset-4">
          記事一覧へ戻る
        </a>
        <h1 className="mt-6 text-3xl font-bold leading-tight md:text-4xl">髪のお悩みガイド｜症状から探す</h1>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-cocoa md:text-base">
          髪や頭皮のことで気になることがあると、まず何を調べたらいいか迷いますよね。このページは、症状ごとに「考えられること」「根拠のある選択肢」「見た目を整える方法」「受診の目安」をまとめた入口です。診断をするページではありません。気になる症状がある場合は、まず医療機関への相談を前提に読んでください。
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {symptomHubs.map((hub) => (
            <a
              key={hub.slug}
              href={`/blog/symptom/${hub.slug}`}
              className="rounded-2xl border border-almond border-l-8 bg-white p-7 shadow-sm transition hover:shadow-card"
              style={{ borderLeftColor: hub.accent, backgroundColor: hub.tint }}
            >
              <h2 className="flex items-center gap-2.5 text-xl font-bold">
                <span className="inline-block h-3.5 w-3.5 shrink-0 rounded-full" style={{ backgroundColor: hub.accent }} aria-hidden="true" />
                {hub.name}
              </h2>
              <p className="mt-4 inline-block rounded-full bg-white/80 px-3 py-1 text-xs font-bold" style={{ color: hub.accent }}>
                こんな方に：{hub.forWhom}
              </p>
              <p className="mt-3 text-sm leading-7 text-cocoa">{hub.intro}</p>
              <span className="mt-4 block text-sm font-bold" style={{ color: hub.accent }}>
                詳しく見る →
              </span>
            </a>
          ))}
        </div>

        <h2 className="mt-14 text-2xl font-bold leading-tight md:text-3xl">年代から探す</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-cocoa md:text-base">
          薄毛の悩みは、年代によって中身が少しずつ変わります。40代は「気になり始め」、50代は「閉経前後で進みやすい時期」、60代は「無理なく付き合っていく時期」。ご自分の年代の記事から読んでみてください。
        </p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {ageGuides.map((guide) => (
            <a
              key={guide.age}
              href={guide.href}
              className="rounded-2xl border border-almond border-l-8 bg-white p-7 shadow-sm transition hover:shadow-card"
              style={{ borderLeftColor: guide.accent, backgroundColor: guide.tint }}
            >
              <h3 className="flex items-center gap-2.5 text-xl font-bold">
                <span className="inline-block h-3.5 w-3.5 shrink-0 rounded-full" style={{ backgroundColor: guide.accent }} aria-hidden="true" />
                {guide.age}の薄毛
              </h3>
              <p className="mt-4 inline-block rounded-full bg-white/80 px-3 py-1 text-xs font-bold" style={{ color: guide.accent }}>
                こんな方に：{guide.forWhom}
              </p>
              <p className="mt-3 text-sm leading-7 text-cocoa">{guide.text}</p>
              <span className="mt-4 block text-sm font-bold" style={{ color: guide.accent }}>
                詳しく見る →
              </span>
            </a>
          ))}
        </div>
      </div>
    </main>
  );
}
