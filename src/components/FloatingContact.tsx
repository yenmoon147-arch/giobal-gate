import { MessageCircle, PhoneCall } from 'lucide-react';
import { BRAND } from '../data/taxiData';

export function FloatingContact() {
  return (
    <>
      {/* Fixed Bottom Call Bar on Mobile Screens */}
      <div
        className="sm:hidden fixed bottom-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md border-t border-[#00B5AD]/30 px-3 py-2 flex items-center gap-2 shadow-lg"
        aria-label="Thanh gọi nhanh trên điện thoại"
      >
        <a
          href={`tel:${BRAND.hotlineRaw}`}
          aria-label={`Gọi ngay ${BRAND.hotlineDisplay}`}
          className="flex-1 inline-flex items-center justify-center gap-2 h-11 px-4 rounded-xl bg-[#00A8A0] active:bg-[#006661] text-white font-extrabold text-base whitespace-nowrap shadow-sm"
        >
          <PhoneCall className="w-4 h-4 shrink-0" />
          <span>Gọi Ngay:</span>
          <span className="font-mono-tabular">{BRAND.hotlineDisplay}</span>
        </a>

        <a
          href={BRAND.zaloUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Nhắn Zalo Sỹ Moon"
          className="inline-flex items-center justify-center gap-1.5 h-11 px-4 rounded-xl bg-[#006661] active:bg-[#004D49] text-white font-bold text-sm whitespace-nowrap"
        >
          <MessageCircle className="w-4 h-4 shrink-0" />
          <span>Zalo</span>
        </a>
      </div>

      {/* Floating Corner Buttons on Tablet & Desktop */}
      <div
        className="hidden sm:flex fixed bottom-5 right-5 z-50 items-center gap-2.5"
        aria-label="Liên hệ nhanh"
      >
        <a
          href={BRAND.zaloUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Nhắn tin Zalo Sỹ Moon"
          className="inline-flex items-center gap-2 h-11 px-4 rounded-xl bg-[#006661] hover:bg-[#004D49] text-white font-bold text-sm shadow-lg transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap"
        >
          <MessageCircle className="w-4 h-4 shrink-0" />
          <span>Zalo</span>
        </a>

        <a
          href={`tel:${BRAND.hotlineRaw}`}
          aria-label={`Gọi đặt xe ngay ${BRAND.hotlineDisplay}`}
          className="inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-[#00A8A0] hover:bg-[#006661] text-white font-extrabold text-sm shadow-lg transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap"
        >
          <PhoneCall className="w-4 h-4 shrink-0" />
          <span className="font-mono-tabular">{BRAND.hotlineDisplay}</span>
        </a>
      </div>
    </>
  );
}
