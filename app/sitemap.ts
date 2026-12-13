import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const paths = [
    { path: "", priority: 1 },
    { path: "/norikae", priority: 0.85 },
    { path: "/price", priority: 0.85 },
    { path: "/cases", priority: 0.8 },
    { path: "/blog", priority: 0.7 },
    { path: "/blog/about-zoumou-extension", priority: 0.75 },
    { path: "/blog/repair", priority: 0.7 },
    { path: "/blog/faq", priority: 0.7 },
    { path: "/blog/price-and-annual-cost", priority: 0.75 },
    { path: "/blog/merits-demerits", priority: 0.7 },
    { path: "/blog/wakeme", priority: 0.75 },
    { path: "/blog/tsumuji", priority: 0.75 },
    { path: "/blog/maegami", priority: 0.75 },
    { path: "/blog/ikumo-myth-wakame", priority: 0.7 },
    { path: "/blog/ikumo-effect-period", priority: 0.7 },
    { path: "/blog/ikumo-shampoo-role", priority: 0.7 },
    { path: "/blog/ikumo-aga-and-ikumozai", priority: 0.7 },
    { path: "/blog/ikumo-myth-kurogoma", priority: 0.7 },
    { path: "/blog/ikumo-myth-scalp-massage", priority: 0.7 },
    { path: "/blog/ikumo-salon-or-clinic", priority: 0.7 },
    { path: "/blog/ikumo-wakeme-while-care", priority: 0.7 },
    { path: "/blog/ikumo-no-effect-review", priority: 0.7 },
    { path: "/blog/ikumo-yametara", priority: 0.7 },
    { path: "/blog/ikumo-tsumuji-first-step", priority: 0.7 },
    { path: "/blog/ikumo-thin-look-arrange", priority: 0.7 },
    { path: "/blog/ikumo-cost-thinking", priority: 0.7 },
    { path: "/blog/ikumo-sleep-food-habit", priority: 0.7 },
    { path: "/blog/ikumo-myth-supplement", priority: 0.7 },
    { path: "/blog/ikumo-myth-zinc", priority: 0.7 },
    { path: "/blog/ikumo-myth-cut-thicker", priority: 0.7 },
    { path: "/blog/ikumo-myth-hat", priority: 0.7 },
    { path: "/blog/ikumo-myth-gray-hair-pluck", priority: 0.7 },
    { path: "/blog/ikumo-myth-daily-shampoo", priority: 0.7 },
    { path: "/blog/ikumo-scalp-dry", priority: 0.7 },
    { path: "/blog/ikumo-dandruff-types", priority: 0.7 },
    { path: "/blog/ikumo-scalp-dry-winter", priority: 0.7 },
    { path: "/blog/ikumo-myth-scalp-lotion", priority: 0.7 },
    { path: "/blog/ikumo-scalp-washing-dry", priority: 0.7 },
    { path: "/blog/ikumo-how-to-apply", priority: 0.7 },
    { path: "/blog/ikumo-color-perm-order", priority: 0.7 },
    { path: "/blog/ikumo-women-men-products", priority: 0.7 },
    { path: "/blog/ikumo-alopecia-areata-first", priority: 0.7 },
    { path: "/blog/ikumo-alcohol-smoking", priority: 0.7 },
    { path: "/blog/symptom", priority: 0.75 },
    { path: "/blog/symptom/wakeme", priority: 0.7 },
    { path: "/blog/symptom/tsumuji", priority: 0.7 },
    { path: "/blog/symptom/maegami", priority: 0.7 },
    { path: "/blog/symptom/overall", priority: 0.7 },
    { path: "/blog/symptom/nukege", priority: 0.7 },
    { path: "/blog/symptom/scalp", priority: 0.7 },
    { path: "/blog/symptom/shiraga", priority: 0.7 },
    { path: "/blog/symptom/enkei", priority: 0.7 }
  ];

  return paths.map((item) => ({
    url: `${siteUrl}${item.path}`,
    lastModified,
    changeFrequency: "monthly",
    priority: item.priority
  }));
}
