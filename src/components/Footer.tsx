import { MapPin, MessageCircle, PhoneCall } from 'lucide-react';
import { BRAND } from '../data/taxiData';

export function Footer() {
  return (
    <footer className="bg-[#022E2C] text-teal-50/90 border-t border-[#00B5AD]/25 pb-20 sm:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/15">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-3">
            <p className="font-display text-lg font-extrabold text-white tracking-tight">
              {BRAND.fullName}
            </p>
            <p className="text-sm text-teal-100/85 leading-relaxed max-w-md">
              Phục vụ Taxi 4 chỗ – 7 chỗ, xe ghép Quảng Ngãi ↔ Đà Nẵng, đưa đón sân bay Chu Lai – Đà Nẵng, xe du lịch – đi tỉnh, đưa đón bệnh viện và nhận lái hộ ô tô theo yêu cầu.
            </p>
            <div className="flex items-center gap-2 text-sm text-[#99F6E4] pt-1">
              <MapPin className="w-4 h-4 shrink-0" />
              <span>Huyện Bình Sơn, Tỉnh Quảng Ngãi · {BRAND.hours}</span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3 space-y-2.5">
            <h3 className="font-display text-sm font-bold text-white mb-3">
              Dịch vụ chính
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#dich-vu" className="hover:text-white transition-colors">
                  1. Taxi 4 chỗ – 7 chỗ
                </a>
              </li>
              <li>
                <a href="#san-bay" className="hover:text-white transition-colors">
                  2. Xe ghép Quảng Ngãi ↔ Đà Nẵng
                </a>
              </li>
              <li>
                <a href="#san-bay" className="hover:text-white transition-colors">
                  3. Đưa đón sân bay Chu Lai – Đà Nẵng
                </a>
              </li>
              <li>
                <a href="#du-lich" className="hover:text-white transition-colors">
                  4. Xe du lịch – đi tỉnh
                </a>
              </li>
              <li>
                <a href="#kham-benh" className="hover:text-white transition-colors">
                  5. Đưa đón bệnh viện
                </a>
              </li>
              <li>
                <a href="#dich-vu" className="hover:text-white transition-colors">
                  6. Nhận lái hộ ô tô
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="font-display text-sm font-bold text-white mb-3">
              Hotline đặt xe 24/7 ({BRAND.operator})
            </h3>
            <a
              href={`tel:${BRAND.hotlineRaw}`}
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-[#00A8A0] hover:bg-[#008C85] text-white font-mono-tabular text-2xl font-extrabold transition-colors shadow-sm"
            >
              <PhoneCall className="w-5 h-5" />
              <span>{BRAND.hotlineDisplay}</span>
            </a>
            <div>
              <a
                href={BRAND.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-semibold transition-colors mt-1"
              >
                <MessageCircle className="w-4 h-4 text-[#99F6E4]" />
                <span>Nhắn Zalo: {BRAND.hotlineDisplay}</span>
              </a>
            </div>
            <p className="text-xs text-teal-100/70 pt-1">
              Taxi Bình Sơn · Taxi Quảng Ngãi · Taxi đưa đón sân bay Quảng Ngãi
            </p>
          </div>
        </div>

        {/* Independent Service Disclaimer */}
        <div className="pt-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 text-xs text-teal-100/80 leading-relaxed">
          <p className="max-w-3xl">
            <strong className="text-white">Lưu ý minh bạch:</strong> Đây là trang thông tin giới thiệu dịch vụ vận tải độc lập tại khu vực Bình Sơn – Quảng Ngãi (Sỹ Moon). Website này không phải và không tự nhận là website chính thức của thương hiệu Xanh SM (GSM).
          </p>
          <p className="shrink-0 text-teal-100/75">
            © {new Date().getFullYear()} {BRAND.fullName}
          </p>
        </div>
      </div>
    </footer>
  );
}
