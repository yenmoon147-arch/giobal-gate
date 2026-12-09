import { motion } from 'motion/react';
import { ArrowRight, Check, PhoneCall, ShieldCheck, Car } from 'lucide-react';
import { BRAND, IMAGES, SERVICES } from '../data/taxiData';
import { SmartImage } from './SmartImage';

interface ServicesSectionProps {
  onSelectService: (serviceValue: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="dich-vu" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 lg:mb-16">
          <p className="text-sm font-semibold text-[#006661] mb-2">
            Giới thiệu dịch vụ vận tải
          </p>
          <h2
            className="font-display font-bold tracking-tight text-slate-900 leading-tight mb-4"
            style={{
              fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
              textWrap: 'balance',
            }}
          >
            Đội xe 4 chỗ – 7 chỗ đời mới và 6 dịch vụ chuyên tuyến
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Tổng đài Taxi Xanh Bình Sơn – Quảng Ngãi (Sỹ Moon) phục vụ người dân địa phương, gia đình và chuyên gia công tác tại Khu kinh tế Dung Quất với phương châm đón đúng giờ, xe sạch sẽ và báo giá rõ ràng qua điện thoại.
          </p>
        </div>

        {/* Fleet Showcase: 4-Seater & 7-Seater */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* 4-Seater Card */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col bg-[#E6F8F7]/65 border border-[#00B5AD]/25 rounded-2xl overflow-hidden"
          >
            <div className="aspect-[4/3] w-full overflow-hidden bg-slate-200">
              <SmartImage
                src={IMAGES.fleet4}
                alt="Xe taxi điện 4 chỗ tại Bình Sơn Quảng Ngãi"
                fallbackTitle="Xe Điện 4 Chỗ – Bình Sơn"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 sm:p-8 flex flex-col flex-1 justify-between">
              <div>
                <p className="text-xs font-semibold text-[#006661] mb-2">
                  Dòng xe 4 chỗ · Phù hợp 1–3 hành khách
                </p>
                <h3 className="font-display text-2xl font-bold text-slate-900 mb-3">
                  Taxi 4 Chỗ Gọn Nhẹ, Êm Ái
                </h3>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-5">
                  Linh hoạt trên mọi tuyến đường liên xã tại Bình Sơn, KKT Dung Quất, đi ghép hoặc đi riêng Quảng Ngãi – Đà Nẵng. Khoang xe yên tĩnh, không mùi xăng dầu, dễ chịu cho người hay say xe.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[#00B5AD]/20">
                <span className="text-sm font-medium text-slate-700">
                  Báo giá trực tiếp trước khi đi
                </span>
                <div className="flex items-center gap-2.5">
                  <a
                    href={`tel:${BRAND.hotlineRaw}`}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#00A8A0] hover:bg-[#006661] text-white text-sm font-bold transition-colors whitespace-nowrap"
                  >
                    <PhoneCall className="w-4 h-4" />
                    <span>Gọi đặt xe</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => onSelectService('Taxi 4 chỗ – 7 chỗ')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-white hover:bg-[#E6F8F7] border border-[#00B5AD]/35 text-[#006661] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Hẹn giờ</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.article>

          {/* 7-Seater Card */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col bg-[#E6F8F7]/65 border border-[#00B5AD]/25 rounded-2xl overflow-hidden"
          >
            <div className="aspect-[4/3] w-full overflow-hidden bg-slate-200">
              <SmartImage
                src={IMAGES.fleet7}
                alt="Xe taxi điện 7 chỗ rộng rãi phục vụ gia đình và sân bay tại Bình Sơn Quảng Ngãi"
                fallbackTitle="Xe Điện 7 Chỗ – Bình Sơn"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 sm:p-8 flex flex-col flex-1 justify-between">
              <div>
                <p className="text-xs font-semibold text-[#006661] mb-2">
                  Dòng xe 7 chỗ · Tối đa 6 hành khách + hành lý
                </p>
                <h3 className="font-display text-2xl font-bold text-slate-900 mb-3">
                  Taxi 7 Chỗ Rộng Rãi Gia Đình
                </h3>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-5">
                  Khoang cabin thoáng rộng, cốp chứa được nhiều vali cỡ lớn. Lựa chọn lý tưởng cho gia đình đi sân bay Chu Lai – Đà Nẵng, nhóm du lịch cảng Sa Kỳ – Lý Sơn hoặc đi tỉnh đường dài.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[#00B5AD]/20">
                <span className="text-sm font-medium text-slate-700">
                  Có sẵn xe phục vụ theo nhóm
                </span>
                <div className="flex items-center gap-2.5">
                  <a
                    href={`tel:${BRAND.hotlineRaw}`}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#00A8A0] hover:bg-[#006661] text-white text-sm font-bold transition-colors whitespace-nowrap"
                  >
                    <PhoneCall className="w-4 h-4" />
                    <span>Gọi đặt xe</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => onSelectService('Taxi 4 chỗ – 7 chỗ')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-white hover:bg-[#E6F8F7] border border-[#00B5AD]/35 text-[#006661] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Hẹn giờ</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.article>
        </div>

        {/* All 6 Services Grid in Exact Requested Order */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.35, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between p-6 rounded-2xl bg-white border border-slate-200 hover:border-[#00B5AD] transition-colors duration-150"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono-tabular text-sm font-bold text-[#00A8A0]">
                    {service.number}.
                  </span>
                  {service.id === 'nhan-lai-ho-o-to' ? (
                    <ShieldCheck className="w-5 h-5 text-[#006661]" />
                  ) : (
                    <Car className="w-5 h-5 text-[#006661]/80" />
                  )}
                </div>

                <h3 className="font-display text-xl font-bold text-slate-900 mb-2.5">
                  {service.title}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed mb-5">
                  {service.summary}
                </p>

                <ul className="space-y-2 mb-6">
                  {service.highlights.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2 text-sm text-slate-700"
                    >
                      <Check className="w-4 h-4 text-[#00A8A0] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <a
                  href={`tel:${BRAND.hotlineRaw}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#00A8A0] hover:bg-[#006661] text-white text-xs font-bold transition-colors whitespace-nowrap"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>Gọi: {BRAND.hotlineDisplay}</span>
                </a>
                <button
                  type="button"
                  onClick={() => onSelectService(service.bookingValue)}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-[#006661] hover:text-[#00A8A0] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Hẹn lịch</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dedicated Callout for Chauffeur / Nhận lái hộ ô tô */}
        <div className="mt-10 rounded-2xl bg-[#006661] text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="flex items-start gap-5 max-w-2xl">
            <div className="hidden sm:flex w-14 h-14 rounded-xl bg-white/10 border border-white/20 items-center justify-center shrink-0">
              <svg
                viewBox="0 0 32 32"
                fill="none"
                className="w-8 h-8 text-[#5EEAD4]"
                aria-hidden="true"
              >
                <circle cx="16" cy="16" r="12" stroke="currentColor" strokeWidth="2.2" />
                <circle cx="16" cy="16" r="3" stroke="currentColor" strokeWidth="2.2" />
                <path d="M5 14h8M19 14h8M16 19v9" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              </svg>
            </div>
            <div>
              <h3 className="font-display text-xl font-bold mb-1.5">
                Cần tài xế nhận lái hộ ô tô đưa bạn và xe về nhà an toàn?
              </h3>
              <p className="text-sm sm:text-base text-teal-50/90 leading-relaxed">
                Sau tiệc liên hoan, tiếp khách hoặc khi cần người cầm lái đường dài tại Bình Sơn – Quảng Ngãi, hãy gọi ngay tổng đài để có tài xế kinh nghiệm hỗ trợ tận nơi.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={`tel:${BRAND.hotlineRaw}`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#00A8A0] hover:bg-[#008C85] border border-[#5EEAD4]/40 text-white font-bold text-sm transition-colors whitespace-nowrap"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Gọi Lái Hộ: {BRAND.hotlineDisplay}</span>
            </a>
            <button
              type="button"
              onClick={() => onSelectService('Nhận lái hộ ô tô')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-[#006661] hover:bg-[#E6F8F7] font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Gửi yêu cầu</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
