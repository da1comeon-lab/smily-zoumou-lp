import { bookingUrl, lineUrl } from "@/lib/site-data";

type CTAButtonsProps = {
  stacked?: boolean;
  /** 設置場所（計測で区別するため）。例: "top-fv" / "price-bottom" */
  location?: string;
  /** WEB予約とLINE相談の役割の違いを短く添える */
  guide?: boolean;
};

export function CTAButtons({ stacked = false, location = "inline", guide = false }: CTAButtonsProps) {
  return (
    <div>
      <div className={`flex ${stacked ? "flex-col" : "flex-col sm:flex-row"} gap-3`}>
        <a
          data-cta="booking"
          data-cta-location={location}
          href={bookingUrl}
          className="inline-flex min-h-[52px] items-center justify-center rounded-full bg-walnut px-6 py-3.5 text-center text-sm font-bold text-white shadow-soft transition hover:opacity-90 focus:outline-none focus:ring-4 focus:ring-sage/30"
        >
          空席確認・WEB予約
        </a>
        <a
          data-cta="line"
          data-cta-location={location}
          href={lineUrl}
          className="inline-flex min-h-[52px] items-center justify-center rounded-full bg-line px-6 py-3.5 text-center text-sm font-bold text-white shadow-soft transition hover:opacity-90 focus:outline-none focus:ring-4 focus:ring-line/30"
        >
          LINEで無料相談
        </a>
      </div>
      {guide ? (
        <p className="mt-3 text-sm leading-6 text-cocoa">
          すぐ予約したい方はWEB予約へ。本数や料金に不安・疑問がある方は、まずLINEで無料相談ができます（予約枠は使いません）。
        </p>
      ) : null}
    </div>
  );
}
