import type { Metadata } from "next";
import { symptomHubs } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "髪のお悩みガイド｜症状から探す・大阪のsmily",
  description:
    "分け目・つむじ・前髪・抜け毛・フケや乾燥など、気になる症状ごとに「考えられること」「根拠のある選択肢」「見た目を整える方法」「受診の目安」をまとめた「髪のお悩みガイド」の入口ページです。",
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
      </div>
    </main>
  );
}
