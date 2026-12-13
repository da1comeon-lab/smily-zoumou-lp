import { amazonProductUrl, amazonProductsBySlug, bihadadoSlugs, bihadadoUrl } from "@/lib/site-data";

export function BihadadoBox() {
  return (
    <aside className="mt-10 rounded-2xl border border-almond bg-white p-5">
      <p className="inline-block rounded-full bg-cream px-3 py-1 text-xs font-bold text-cocoa">広告・PR</p>
      <p className="mt-3 text-sm font-bold text-walnut">肌の悩みをオンラインで医師に相談できるサービス</p>
      <p className="mt-2 text-sm leading-7 text-cocoa">
        東京美肌堂は、シミ・ニキビ・肌荒れなど「肌」の悩みを、提携医療機関の医師にオンラインで相談できるサービスです。診察はLINEで完結し、医師の判断で医薬品が処方される場合は自宅へ配送されます。
      </p>
      <p className="mt-2 text-sm leading-7 text-cocoa">
        大切な確認です。東京美肌堂が対象とするのは顔などの「肌」の悩みで、<strong>頭皮の乾燥やフケを治療するサービスではありません</strong>。この記事の頭皮ケアとは切り分けて、「肌そのものの悩み」の相談先として紹介しています。
      </p>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-7 text-cocoa">
        <li>診察料：初診・再診とも無料（公式FAQ・2026-12-13確認）</li>
        <li>費用：処方される場合は商品代＋送料（1発送あたり税込550円）。保険適用外の自由診療です</li>
        <li>診察時間：8:00〜23:00（土日祝も対応）</li>
      </ul>
      <p className="mt-3 text-xs leading-6 text-cocoa">
        ※東京美肌堂は医療機関そのものではなく、診察は提携医療機関の医師が行います。処方は診察の結果によるもので、購入は任意です。お薬には副作用の可能性があります。気になる症状がある場合は医師にご相談ください。当店（smily）は東京美肌堂の運営・診療には関与していません。
      </p>
      <a
        href={bihadadoUrl}
        target="_blank"
        rel="noopener noreferrer sponsored"
        className="mt-4 inline-flex min-h-11 items-center justify-center rounded-full bg-walnut px-6 text-sm font-bold text-white"
      >
        東京美肌堂の公式サイトで詳細を確認する
      </a>
    </aside>
  );
}

export function BihadadoBoxForSlug({ slug }: { slug: string }) {
  if (!bihadadoSlugs.includes(slug)) {
    return null;
  }
  return <BihadadoBox />;
}

export function AmazonBoxes({ slug }: { slug: string }) {
  const products = amazonProductsBySlug[slug];
  if (!products || products.length === 0) {
    return null;
  }
  return (
    <aside className="mt-10 rounded-2xl border border-almond bg-white p-5">
      <p className="inline-block rounded-full bg-cream px-3 py-1 text-xs font-bold text-cocoa">広告・PR（Amazon）</p>
      <p className="mt-3 text-sm font-bold text-walnut">記事の内容に合った商品の公式情報</p>
      <p className="mt-2 text-sm leading-7 text-cocoa">
        この記事のテーマに合う商品を、メーカー公式の情報の範囲で紹介します。当店が効果を保証したり、特定の商品を推奨したりするものではありません。効き方には個人差があります。
      </p>
      <div className="mt-4 space-y-4">
        {products.map((product) => (
          <div key={product.asin} className="rounded-xl bg-cream p-4">
            <p className="text-sm font-bold text-walnut">{product.name}</p>
            <ul className="mt-2 space-y-1 text-sm leading-7 text-cocoa">
              <li>販売元：{product.maker}</li>
              <li>区分：{product.category}</li>
              <li>効能・効果（メーカー公式の表示）：{product.efficacy}</li>
              <li>
                価格：{product.price}（{product.priceDate}確認時点・Amazonで確認。価格は変動します）
              </li>
            </ul>
            <a
              href={amazonProductUrl(product.asin)}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="mt-3 inline-flex min-h-11 items-center justify-center rounded-full bg-walnut px-6 text-sm font-bold text-white"
            >
              Amazonで商品ページを確認する
            </a>
          </div>
        ))}
      </div>
      <p className="mt-3 text-xs leading-6 text-cocoa">
        ※商品の購入は任意です。頭皮に異常がある場合や、抜け毛が急に増えた場合は、商品を選ぶ前に皮膚科等の専門機関へご相談ください。
      </p>
    </aside>
  );
}
