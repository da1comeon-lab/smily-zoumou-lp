import { bookingUrl, lineUrl } from "@/lib/site-data";

type CTAButtonsProps = {
  stacked?: boolean;
};

export function CTAButtons({ stacked = false }: CTAButtonsProps) {
  return (
    <div className={`flex ${stacked ? "flex-col" : "flex-col sm:flex-row"} gap-3`}>
      <a
        data-cta="booking"
        href={bookingUrl}
        className="inline-flex min-h-[52px] items-center justify-center rounded-full bg-walnut px-6 py-3.5 text-center text-sm font-bold text-white shadow-soft transition hover:opacity-90 focus:outline-none focus:ring-4 focus:ring-sage/30"
      >
        空席確認・WEB予約
      </a>
      <a
        data-cta="line"
        href={lineUrl}
        className="inline-flex min-h-[52px] items-center justify-center rounded-full bg-line px-6 py-3.5 text-center text-sm font-bold text-white shadow-soft transition hover:opacity-90 focus:outline-none focus:ring-4 focus:ring-line/30"
      >
        LINEで無料相談
      </a>
    </div>
  );
}
