import { MessageCircle, PhoneCall } from 'lucide-react';
import { BRAND, ROUTE_REFERENCES } from '../data/taxiData';

interface PricingSectionProps {
  onSelectRoute: (routeText: string, serviceChoice: string) => void;
}

export function PricingSection({ onSelectRoute }: PricingSectionProps) {
  return (
    <section id="bang-gia" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#006661] mb-2">
              Tuyến đường phổ biến & Báo giá trực tiếp
            </p>
            <h2
              className="font-display font-bold tracking-tight text-slate-900 leading-tight mb-3"
              style={{
                fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
                textWrap: 'balance',
              }}
            >
              Các tuyến đường trọng điểm, báo giá rõ ràng trước chuyến đi
            </h2>
            <p className="text-base text-slate-600">
              Cước phí phụ thuộc vào điểm đón cụ thể, loại xe (4 chỗ / 7 chỗ / xe ghép) và lịch trình 1 chiều hay khứ hồi. Vui lòng gọi{' '}
              <a
                href={`tel:${BRAND.hotlineRaw}`}
                className="font-mono-tabular font-bold text-[#006661] underline decoration-[#00B5AD] decoration-2 underline-offset-2"
              >
                {BRAND.hotlineDisplay}
              </a>{' '}
              để nhận báo giá chính xác ngay lập tức.
            </p>
          </div>

          <a
            href={`tel:${BRAND.hotlineRaw}`}
            className="inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-[#00A8A0] hover:bg-[#006661] text-white font-bold text-sm sm:text-base transition-colors whitespace-nowrap shrink-0 shadow-sm self-start lg:self-auto"
          >
            <PhoneCall className="w-4 h-4 shrink-0" />
            <span>Gọi báo giá: {BRAND.hotlineDisplay}</span>
          </a>
        </div>

        {/* Routes Reference Table */}
        <div className="rounded-2xl border border-[#00B5AD]/30 overflow-hidden bg-white">
          <div className="px-6 py-4 bg-[#006661] text-white flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-base sm:text-lg font-bold">
              Danh mục tuyến xe thường xuyên tại Bình Sơn – Quảng Ngãi
            </h3>
            <span className="text-xs sm:text-sm text-[#99F6E4]">
              Báo giá trực tiếp qua điện thoại hoặc Zalo trước khi xuất phát
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-[#E6F8F7]/80 text-xs font-semibold text-[#006661]">
                  <th className="py-3.5 px-6">Tuyến đường</th>
                  <th className="py-3.5 px-4 whitespace-nowrap">Cự ly tham khảo</th>
                  <th className="py-3.5 px-4 whitespace-nowrap">Hình thức xe</th>
                  <th className="py-3.5 px-4">Hình thức báo giá</th>
                  <th className="py-3.5 px-6 text-right">Liên hệ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {ROUTE_REFERENCES.map((row) => (
                  <tr
                    key={row.route}
                    className="hover:bg-[#E6F8F7]/45 transition-colors"
                  >
                    <td className="py-4 px-6 font-semibold text-slate-900">
                      {row.route}
                    </td>
                    <td className="py-4 px-4 font-mono-tabular text-slate-600 whitespace-nowrap">
                      {row.distance}
                    </td>
                    <td className="py-4 px-4 text-slate-700 whitespace-nowrap">
                      {row.serviceType}
                    </td>
                    <td className="py-4 px-4 text-slate-600">
                      {row.policyNote}
                    </td>
                    <td className="py-4 px-6 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-2">
                        <a
                          href={`tel:${BRAND.hotlineRaw}`}
                          className="px-3.5 py-2 rounded-lg bg-[#00A8A0] hover:bg-[#006661] text-white font-bold text-xs transition-colors"
                        >
                          Gọi hỏi giá
                        </a>
                        <button
                          type="button"
                          onClick={() =>
                            onSelectRoute(row.route, row.serviceValue)
                          }
                          className="px-3.5 py-2 rounded-lg bg-[#E6F8F7] hover:bg-[#006661] text-[#006661] hover:text-white font-semibold text-xs transition-colors cursor-pointer"
                        >
                          Chọn tuyến
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Transparent Quote Callout */}
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 px-5 py-4 rounded-xl bg-[#E6F8F7] border border-[#00B5AD]/30 text-sm text-slate-800">
          <p>
            Cam kết <strong>không tự ý tăng giá</strong>, luôn thống nhất chi phí trọn gói hoặc theo đồng hồ trước khi đón khách.
          </p>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <a
              href={BRAND.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-[#006661] hover:text-[#00A8A0] whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Hỏi giá qua Zalo</span>
            </a>
            <a
              href={`tel:${BRAND.hotlineRaw}`}
              className="inline-flex items-center gap-1.5 font-mono-tabular font-bold text-[#006661] hover:text-[#00A8A0] whitespace-nowrap"
            >
              <PhoneCall className="w-4 h-4" />
              <span>{BRAND.hotlineDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
