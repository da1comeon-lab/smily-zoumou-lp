import { bookingUrl, lineUrl } from "@/lib/site-data";

type CTAButtonsProps = {
  stacked?: boolean;
};

export function CTAButtons({ stacked = false }: CTAButtonsProps) {
  return (
    <div className={`flex ${stacked ? "flex-col" : "flex-col sm:flex-row"} gap-3`}>
      <a
        href={bookingUrl}
        className="inline-flex min-h-[52px] items-center justify-center rounded-full bg-walnut px-6 py-3.5 text-center text-sm font-bold text-white shadow-soft transition hover:opacity-90 focus:outline-none focus:ring-4 focus:ring-sage/30"
      >
        空席確認・予約する
      </a>
      <a
        href={lineUrl}
        className="inline-flex min-h-[52px] items-center justify-center rounded-full bg-line px-6 py-3.5 text-center text-sm font-bold text-white shadow-soft transition hover:opacity-90 focus:outline-none focus:ring-4 focus:ring-line/30"
      >
        LINEで相談する
      </a>
    </div>
  );
}
