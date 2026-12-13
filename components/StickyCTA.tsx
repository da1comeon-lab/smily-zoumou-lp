import { bookingUrl, lineUrl } from "@/lib/site-data";

export function StickyCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-almond bg-white/95 p-3 shadow-[0_-12px_30px_rgba(63,48,40,0.10)] backdrop-blur md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2">
        <a
          href={lineUrl}
          data-cta="line"
          data-cta-location="sticky"
          className="inline-flex min-h-12 items-center justify-center rounded-full bg-line px-3 text-sm font-bold text-white"
        >
          LINEで無料相談
        </a>
        <a
          href={bookingUrl}
          data-cta="booking"
          data-cta-location="sticky"
          className="inline-flex min-h-12 items-center justify-center rounded-full bg-walnut px-3 text-sm font-bold text-white"
        >
          空席確認・WEB予約
        </a>
      </div>
    </div>
  );
}
