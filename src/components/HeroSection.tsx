import { motion } from 'motion/react';
import { CalendarCheck, MessageCircle, PhoneCall } from 'lucide-react';
import { BRAND, IMAGES } from '../data/taxiData';
import { SmartImage } from './SmartImage';

interface HeroSectionProps {
  onBookClick: () => void;
}

const KEY_PILLARS = [
  {
    index: '01',
    title: 'Đón nhanh 5–10 phút',
    detail: 'Phục vụ rộng khắp Châu Ổ, KKT Dung Quất và các xã Bình Sơn.',
  },
  {
    index: '02',
    title: 'Taxi 4–7 chỗ & Xe ghép',
    detail: 'Xe điện êm ái, sạch sẽ, có tuyến xe ghép Quảng Ngãi ↔ Đà Nẵng.',
  },
  {
    index: '03',
    title: 'Sân bay – Du lịch – Bệnh viện',
    detail: 'Chuyên tuyến Chu Lai, Đà Nẵng, cảng Sa Kỳ – Lý Sơn, bệnh viện.',
  },
  {
    index: '04',
    title: 'Báo giá trực tiếp rõ ràng',
    detail: 'Thỏa thuận minh bạch trước chuyến đi, phục vụ 24/7 cả Lễ, Tết.',
  },
];

export function HeroSection({ onBookClick }: HeroSectionProps) {
  return (
    <section id="trang-chu" className="relative bg-[#033A38] text-white overflow-hidden">
      {/* Large 16:9 Electric Taxi Backdrop with Deep Xanh SM Scrim */}
      <div className="relative min-h-[560px] lg:min-h-[630px] flex items-center">
        <div className="absolute inset-0">
          <SmartImage
            src={IMAGES.hero}
            alt="Tổng đài Taxi Xanh Bình Sơn Quảng Ngãi phục vụ xe điện 4 chỗ và 7 chỗ"
            fallbackTitle="Tổng Đài Taxi Xanh Bình Sơn – Quảng Ngãi"
            eager
            className="w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#022C2A]/95 via-[#03423F]/84 to-[#03423F]/40"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl"
          >
            {/* Clean Unboxed Metadata */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-[#99F6E4] mb-4">
              <span>{BRAND.fullName}</span>
              <span aria-hidden="true">·</span>
              <span>{BRAND.operator}</span>
              <span aria-hidden="true">·</span>
              <span>{BRAND.hours}</span>
            </div>

            <h1
              className="font-display font-extrabold tracking-tight text-white leading-[1.12] mb-5"
              style={{
                fontSize: 'clamp(2.1rem, 4.2vw, 3.55rem)',
                textWrap: 'balance',
              }}
            >
              Tổng Đài Taxi Xanh{' '}
              <span className="text-[#5EEAD4]">Bình Sơn – Quảng Ngãi</span>
            </h1>

            <p className="text-base sm:text-lg text-teal-50/95 leading-relaxed max-w-2xl mb-8">
              Chuyên phục vụ Taxi 4 chỗ – 7 chỗ, xe ghép Quảng Ngãi ↔ Đà Nẵng, đưa đón sân bay Chu Lai – Đà Nẵng, xe du lịch – đi tỉnh, đưa đón bệnh viện và nhận lái hộ ô tô theo yêu cầu.
            </p>

            {/* High-Contrast White Card with Huge Xanh SM Hotline & Call Button */}
            <div className="bg-white text-slate-900 rounded-2xl p-5 sm:p-6 max-w-2xl mb-7 shadow-xl border border-[#00B5AD]/35">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
                <div>
                  <p className="text-xs sm:text-sm font-semibold text-[#006661] mb-1">
                    Gọi tổng đài đặt xe nhanh 24/7
                  </p>
                  <a
                    href={`tel:${BRAND.hotlineRaw}`}
                    className="inline-block font-mono-tabular text-4xl sm:text-5xl font-extrabold tracking-tight text-[#006661] hover:text-[#00A8A0] transition-colors leading-none"
                    aria-label={`Gọi hotline ${BRAND.hotlineDisplay}`}
                  >
                    {BRAND.hotlineDisplay}
                  </a>
                </div>

                <a
                  href={`tel:${BRAND.hotlineRaw}`}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-[#00A8A0] hover:bg-[#006661] text-white font-bold text-base transition-colors duration-150 whitespace-nowrap shrink-0 shadow-md"
                >
                  <PhoneCall className="w-5 h-5 shrink-0" />
                  <span>Gọi Đặt Xe Ngay</span>
                </a>
              </div>
            </div>

            {/* Secondary Functional Actions */}
            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href={BRAND.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#006661] hover:bg-[#004D49] border border-[#5EEAD4]/35 text-white font-semibold text-sm sm:text-base transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4 shrink-0 text-[#99F6E4]" />
                <span>Nhắn Zalo Sỹ Moon</span>
              </a>

              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/12 hover:bg-white/20 border border-white/30 text-white font-semibold text-sm sm:text-base transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <CalendarCheck className="w-4 h-4 shrink-0" />
                <span>Để lại thông tin hẹn đón</span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Full-Width 4-Column Summary Strip */}
      <div className="bg-[#022E2C] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {KEY_PILLARS.map((item) => (
              <div key={item.index} className="flex items-start gap-3.5">
                <span className="font-mono-tabular text-sm font-bold text-[#5EEAD4] pt-0.5 shrink-0">
                  {item.index}.
                </span>
                <div>
                  <h2 className="font-display text-sm font-bold text-white mb-1">
                    {item.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-teal-100/85 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
