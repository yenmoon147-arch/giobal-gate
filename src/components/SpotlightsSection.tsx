import { motion } from 'motion/react';
import { ArrowRight, Check, PhoneCall } from 'lucide-react';
import { BRAND, IMAGES } from '../data/taxiData';
import { SmartImage } from './SmartImage';

interface SpotlightsSectionProps {
  onSelectService: (serviceValue: string, defaultDropoff?: string) => void;
}

const SPOTLIGHTS = [
  {
    id: 'san-bay',
    kicker: 'Xe ghép & Đưa đón sân bay Chu Lai – Đà Nẵng',
    title: 'Đưa đón Sân bay Chu Lai, Đà Nẵng & Xe ghép Quảng Ngãi ↔ Đà Nẵng',
    description:
      'Khoảng cách từ Bình Sơn đến sân bay Chu Lai chỉ khoảng 25–30 phút di chuyển. Ngoài xe riêng đưa đón tận sảnh sân bay Chu Lai và Đà Nẵng, tổng đài còn có tuyến xe ghép Quảng Ngãi ↔ Đà Nẵng chạy liên tục hàng ngày, đón trả tận nhà tiết kiệm.',
    points: [
      'Đón trả tận nhà tại Châu Ổ, KKT Dung Quất và các xã Bình Sơn',
      'Theo dõi giờ bay thực tế, không lo lỡ chuyến hay trễ giờ đón',
      'Có lựa chọn đi ghép tiết kiệm hoặc bao xe 4 chỗ – 7 chỗ riêng',
    ],
    image: IMAGES.airport,
    alt: 'Dịch vụ taxi đưa đón sân bay Chu Lai Đà Nẵng và xe ghép Quảng Ngãi Đà Nẵng',
    serviceValue: 'Đưa đón sân bay Chu Lai – Đà Nẵng',
    defaultDropoff: 'Sân bay Chu Lai',
    ctaLabel: 'Hẹn xe sân bay / xe ghép',
  },
  {
    id: 'du-lich',
    kicker: 'Xe du lịch – đi tỉnh',
    title: 'Khám phá Cảng Sa Kỳ – Đảo Lý Sơn, Mỹ Khê, Hội An & đi tỉnh',
    description:
      'Đáp ứng mọi lịch trình tham quan nghỉ dưỡng và công tác đi tỉnh từ Bình Sơn – Quảng Ngãi. Đón kịp giờ tàu cao tốc sáng sớm tại cảng Sa Kỳ hoặc phục vụ theo lịch trình riêng đi Hội An, Đà Nẵng, Quy Nhơn.',
    points: [
      'Chuyên tuyến Bình Sơn – Cảng Sa Kỳ đi đảo Lý Sơn',
      'Tham quan Gành Yến, biển Khe Hai, biển Mỹ Khê, chùa Thiên Ấn',
      'Nhận hợp đồng xe du lịch – đi tỉnh 1 chiều hoặc khứ hồi',
    ],
    image: IMAGES.travel,
    alt: 'Xe du lịch đi tỉnh từ Bình Sơn Quảng Ngãi tới cảng Sa Kỳ Lý Sơn và các điểm du lịch',
    serviceValue: 'Xe du lịch – đi tỉnh',
    defaultDropoff: 'Cảng Sa Kỳ (đi Lý Sơn)',
    ctaLabel: 'Hẹn xe du lịch',
  },
  {
    id: 'kham-benh',
    kicker: 'Đưa đón bệnh viện',
    title: 'Đồng hành chu đáo trên mọi chuyến đi khám bệnh, bệnh viện',
    description:
      'Hiểu rõ nhu cầu đi khám bệnh từ sáng sớm của bà con Bình Sơn – Quảng Ngãi, tài xế luôn giữ tốc độ êm ái, hỗ trợ người lớn tuổi lên xuống xe cẩn thận và sẵn sàng chờ đón khứ hồi về tận nhà.',
    points: [
      'Đưa đón Trung tâm Y tế Bình Sơn, BV Đa khoa Quảng Ngãi, BV Phúc Hưng',
      'Tuyến chuyên khoa đi Bệnh viện Đà Nẵng, BV Ung Bướu, BV C Đà Nẵng',
      'Khởi hành sớm theo lịch hẹn khám, đón đúng cổng bệnh viện khi về',
    ],
    image: IMAGES.hospital,
    alt: 'Taxi đưa đón bệnh viện tận tình tại Quảng Ngãi và Đà Nẵng',
    serviceValue: 'Đưa đón bệnh viện',
    defaultDropoff: 'BV Đa khoa Quảng Ngãi',
    ctaLabel: 'Hẹn xe khám bệnh',
  },
];

export function SpotlightsSection({ onSelectService }: SpotlightsSectionProps) {
  return (
    <section className="py-16 lg:py-24 bg-[#E6F8F7] border-y border-[#00B5AD]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 lg:space-y-24">
        {SPOTLIGHTS.map((item, idx) => {
          const isReversed = idx % 2 === 1;
          return (
            <motion.div
              key={item.id}
              id={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch"
            >
              {/* Image Column */}
              <div
                className={`lg:col-span-6 ${
                  isReversed ? 'lg:order-2' : 'lg:order-1'
                }`}
              >
                <div className="aspect-[4/3] lg:h-full rounded-2xl overflow-hidden border border-[#00B5AD]/25 bg-white">
                  <SmartImage
                    src={item.image}
                    alt={item.alt}
                    fallbackTitle={item.kicker}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Copy Column */}
              <div
                className={`lg:col-span-6 flex flex-col justify-center ${
                  isReversed ? 'lg:order-1' : 'lg:order-2'
                }`}
              >
                <p className="text-sm font-semibold text-[#006661] mb-2">
                  {item.kicker}
                </p>
                <h2
                  className="font-display font-bold tracking-tight text-slate-900 leading-tight mb-4"
                  style={{
                    fontSize: 'clamp(1.6rem, 2.8vw, 2.25rem)',
                    textWrap: 'balance',
                  }}
                >
                  {item.title}
                </h2>
                <p className="text-base text-slate-700 leading-relaxed mb-6">
                  {item.description}
                </p>

                <ul className="space-y-3 mb-8">
                  {item.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2.5 text-sm sm:text-base text-slate-800"
                    >
                      <Check className="w-5 h-5 text-[#00A8A0] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center gap-3.5">
                  <a
                    href={`tel:${BRAND.hotlineRaw}`}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#00A8A0] hover:bg-[#006661] text-white font-bold text-sm sm:text-base transition-colors whitespace-nowrap shadow-sm"
                  >
                    <PhoneCall className="w-4 h-4" />
                    <span className="font-mono-tabular">
                      Gọi {BRAND.hotlineDisplay}
                    </span>
                  </a>

                  <button
                    type="button"
                    onClick={() =>
                      onSelectService(item.serviceValue, item.defaultDropoff)
                    }
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-teal-50 border border-[#00B5AD]/35 text-[#006661] font-semibold text-sm sm:text-base transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>{item.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
