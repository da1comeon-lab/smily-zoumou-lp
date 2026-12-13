import type { Metadata } from "next";
import { symptomHubs } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "気になる症状から探す｜育毛wiki・大阪のsmily",
  description:
    "分け目・つむじ・前髪・抜け毛・フケや乾燥など、症状ごとに「考えられること」「根拠のある選択肢」「見た目を整える方法」「受診の目安」をまとめた入口ページです。",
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
        <h1 className="mt-6 text-3xl font-bold leading-tight md:text-4xl">気になる症状から探す｜育毛wiki</h1>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-cocoa md:text-base">
          髪や頭皮のことで気になることがあると、まず何を調べたらいいか迷いますよね。このページは、症状ごとに「考えられること」「根拠のある選択肢」「見た目を整える方法」「受診の目安」をまとめた入口です。診断をするページではありません。気になる症状がある場合は、まず医療機関への相談を前提に読んでください。
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {symptomHubs.map((hub) => (
            <a
              key={hub.slug}
              href={`/blog/symptom/${hub.slug}`}
              className="rounded-2xl border border-almond bg-white p-6 shadow-sm"
            >
              <h2 className="text-lg font-bold">{hub.name}</h2>
              <p className="mt-3 text-sm leading-7 text-cocoa">{hub.intro}</p>
            </a>
          ))}
        </div>
      </div>
    </main>
  );
}
