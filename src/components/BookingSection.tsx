import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Copy,
  MapPin,
  MessageCircle,
  PhoneCall,
  RotateCcw,
} from 'lucide-react';
import {
  BRAND,
  MAP_LOCATIONS,
  QUICK_DROPOFFS,
  QUICK_PICKUPS,
} from '../data/taxiData';

export interface BookingPrefill {
  serviceType?: string;
  pickup?: string;
  dropoff?: string;
  nonce?: number;
}

interface BookingSectionProps {
  prefill?: BookingPrefill;
}

interface SubmittedRequest {
  code: string;
  name: string;
  phone: string;
  serviceType: string;
  pickup: string;
  dropoff: string;
  pickupTime: string;
  notes: string;
}

const SERVICE_OPTIONS = [
  'Taxi 4 chỗ – 7 chỗ',
  'Xe ghép Quảng Ngãi ↔ Đà Nẵng',
  'Đưa đón sân bay Chu Lai – Đà Nẵng',
  'Xe du lịch – đi tỉnh',
  'Đưa đón bệnh viện',
  'Nhận lái hộ ô tô',
];

function getDefaultTimeValue() {
  const now = new Date();
  now.setMinutes(now.getMinutes() + 15);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(
    now.getDate()
  )}T${pad(now.getHours())}:${pad(now.getMinutes())}`;
}

export function BookingSection({ prefill }: BookingSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceType, setServiceType] = useState(SERVICE_OPTIONS[0]);
  const [pickup, setPickup] = useState('');
  const [dropoff, setDropoff] = useState('');
  const [timingMode, setTimingMode] = useState<'now' | 'schedule'>('now');
  const [scheduledTime, setScheduledTime] = useState(getDefaultTimeValue);
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState<SubmittedRequest | null>(null);
  const [copied, setCopied] = useState(false);

  const [selectedMapLoc, setSelectedMapLoc] = useState(MAP_LOCATIONS[0]);

  useEffect(() => {
    if (!prefill) return;
    if (prefill.serviceType) {
      const matched = SERVICE_OPTIONS.find((opt) =>
        opt.toLowerCase().includes(prefill.serviceType!.toLowerCase())
      );
      setServiceType(matched || SERVICE_OPTIONS[0]);
    }
    if (prefill.pickup) setPickup(prefill.pickup);
    if (prefill.dropoff) setDropoff(prefill.dropoff);
    setSubmitted(null);
    setErrorMsg('');
  }, [prefill]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanName = name.trim();
    const cleanPhone = phone.replace(/[\s.-]/g, '');
    const cleanPickup = pickup.trim();
    const cleanDropoff = dropoff.trim();

    if (cleanName.length < 2) {
      setErrorMsg('Vui lòng nhập họ và tên của quý khách.');
      return;
    }

    if (!/^(0|\+84)[0-9]{8,10}$/.test(cleanPhone)) {
      setErrorMsg('Số điện thoại chưa hợp lệ (ví dụ: 0912345678).');
      return;
    }

    if (cleanPickup.length < 3) {
      setErrorMsg('Vui lòng nhập điểm đón cụ thể tại Bình Sơn – Quảng Ngãi.');
      return;
    }

    if (cleanDropoff.length < 2) {
      setErrorMsg('Vui lòng nhập điểm đến dự kiến.');
      return;
    }

    const formattedTime =
      timingMode === 'now'
        ? 'Đón ngay lập tức'
        : new Date(scheduledTime).toLocaleString('vi-VN', {
            hour: '2-digit',
            minute: '2-digit',
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
          });

    const requestCode = `TX-${Math.floor(1000 + Math.random() * 9000)}`;

    setSubmitted({
      code: requestCode,
      name: cleanName,
      phone: phone.trim(),
      serviceType,
      pickup: cleanPickup,
      dropoff: cleanDropoff,
      pickupTime: formattedTime,
      notes: notes.trim(),
    });
    setCopied(false);
  };

  const buildRequestText = (b: SubmittedRequest) => {
    return [
      `YÊU CẦU ĐẶT XE – ${BRAND.fullName} (${b.code})`,
      `- Khách hàng: ${b.name}`,
      `- SĐT: ${b.phone}`,
      `- Dịch vụ: ${b.serviceType}`,
      `- Điểm đón: ${b.pickup}`,
      `- Điểm đến: ${b.dropoff}`,
      `- Thời gian: ${b.pickupTime}`,
      b.notes ? `- Ghi chú: ${b.notes}` : null,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleCopyRequest = async () => {
    if (!submitted) return;
    try {
      await navigator.clipboard.writeText(buildRequestText(submitted));
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  const handleZaloSend = async () => {
    if (submitted) {
      try {
        await navigator.clipboard.writeText(buildRequestText(submitted));
        setCopied(true);
      } catch {
        // Ignore clipboard errors in restricted browsers
      }
    }
    window.open(BRAND.zaloUrl, '_blank', 'noopener,noreferrer');
  };

  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    selectedMapLoc.query
  )}&t=&z=13&ie=UTF8&iwloc=&output=embed`;

  return (
    <section
      id="dat-xe"
      className="py-16 lg:py-24 bg-[#E6F8F7] border-t border-[#00B5AD]/20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-semibold text-[#006661] mb-2">
            Liên hệ tổng đài 24/7
          </p>
          <h2
            className="font-display font-bold tracking-tight text-slate-900 leading-tight mb-3"
            style={{
              fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
              textWrap: 'balance',
            }}
          >
            Gọi ngay tổng đài hoặc gửi thông tin hẹn giờ đón
          </h2>
          <p className="text-base text-slate-700">
            Quý khách có thể bấm gọi trực tiếp số{' '}
            <a
              href={`tel:${BRAND.hotlineRaw}`}
              className="font-mono-tabular font-bold text-[#006661] underline"
            >
              {BRAND.hotlineDisplay}
            </a>{' '}
            để có xe nhanh nhất, hoặc điền biểu mẫu hẹn chuyến để gửi qua Zalo.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Request Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#00B5AD]/25 p-6 sm:p-8 shadow-sm">
            {submitted ? (
              <div className="space-y-6">
                <div className="flex items-start gap-4 p-5 rounded-xl bg-[#E6F8F7] border border-[#00B5AD]/35">
                  <CheckCircle2 className="w-7 h-7 text-[#006661] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-mono-tabular text-xs font-bold text-[#006661] mb-1">
                      Mã yêu cầu: {submitted.code}
                    </p>
                    <h3 className="font-display text-xl font-bold text-slate-900 mb-1">
                      Đã tổng hợp thông tin chuyến đi
                    </h3>
                    <p className="text-sm text-slate-700">
                      Vui lòng bấm <strong>Gọi xác nhận {BRAND.hotlineDisplay}</strong> hoặc <strong>Gửi qua Zalo</strong> để tài xế Sỹ Moon nhận thông tin và báo giá trực tiếp cho quý khách.
                    </p>
                  </div>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm bg-slate-50 rounded-xl p-5 border border-slate-200">
                  <div>
                    <dt className="text-slate-500">Họ và tên</dt>
                    <dd className="font-semibold text-slate-900 mt-0.5">
                      {submitted.name}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Số điện thoại</dt>
                    <dd className="font-mono-tabular font-semibold text-slate-900 mt-0.5">
                      {submitted.phone}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Dịch vụ</dt>
                    <dd className="font-semibold text-[#006661] mt-0.5">
                      {submitted.serviceType}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Thời gian đón</dt>
                    <dd className="font-semibold text-slate-900 mt-0.5">
                      {submitted.pickupTime}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-slate-500">Điểm đón</dt>
                    <dd className="font-semibold text-slate-900 mt-0.5">
                      {submitted.pickup}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-slate-500">Điểm đến</dt>
                    <dd className="font-semibold text-slate-900 mt-0.5">
                      {submitted.dropoff}
                    </dd>
                  </div>
                  {submitted.notes && (
                    <div className="sm:col-span-2">
                      <dt className="text-slate-500">Ghi chú</dt>
                      <dd className="text-slate-700 mt-0.5">{submitted.notes}</dd>
                    </div>
                  )}
                </dl>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`tel:${BRAND.hotlineRaw}`}
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#00A8A0] hover:bg-[#006661] text-white font-bold text-sm transition-colors"
                  >
                    <PhoneCall className="w-4 h-4" />
                    <span>Gọi xác nhận: {BRAND.hotlineDisplay}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleZaloSend}
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#006661] hover:bg-[#004D49] text-white font-semibold text-sm transition-colors cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Gửi qua Zalo</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyRequest}
                    className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-medium text-sm transition-colors cursor-pointer"
                  >
                    <Copy className="w-4 h-4" />
                    <span>{copied ? 'Đã sao chép!' : 'Sao chép thông tin'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-medium text-slate-600 hover:text-[#006661] cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Tạo thông tin khác</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100">
                  <h3 className="font-display text-xl font-bold text-slate-900">
                    Biểu mẫu hẹn giờ đón & tư vấn
                  </h3>
                  <span className="text-xs font-medium text-slate-500">
                    Bắt buộc *
                  </span>
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-sm font-medium text-red-800"
                  >
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-sm font-semibold text-slate-800 mb-1.5"
                    >
                      Họ và tên *
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ví dụ: Nguyễn Văn An"
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#00B5AD] focus:ring-2 focus:ring-[#00B5AD]/20 text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-sm font-semibold text-slate-800 mb-1.5"
                    >
                      Số điện thoại *
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Ví dụ: 0912 345 678"
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-slate-900 font-mono-tabular placeholder:font-sans placeholder:text-slate-400 focus:outline-none focus:border-[#00B5AD] focus:ring-2 focus:ring-[#00B5AD]/20 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-service"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Dịch vụ cần sử dụng *
                  </label>
                  <select
                    id="booking-service"
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-slate-900 focus:outline-none focus:border-[#00B5AD] focus:ring-2 focus:ring-[#00B5AD]/20 text-sm"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="booking-pickup"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Điểm đón *
                  </label>
                  <input
                    id="booking-pickup"
                    type="text"
                    required
                    value={pickup}
                    onChange={(e) => setPickup(e.target.value)}
                    placeholder="Nhập địa chỉ, thôn/xã tại Bình Sơn – Quảng Ngãi"
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#00B5AD] focus:ring-2 focus:ring-[#00B5AD]/20 text-sm"
                  />
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {QUICK_PICKUPS.map((loc) => (
                      <button
                        key={loc}
                        type="button"
                        onClick={() => setPickup(loc)}
                        className="px-2.5 py-1 rounded-md bg-[#E6F8F7]/80 hover:bg-[#E6F8F7] text-xs font-medium text-[#006661] border border-[#00B5AD]/30 transition-colors cursor-pointer"
                      >
                        + {loc}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-dropoff"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Điểm đến *
                  </label>
                  <input
                    id="booking-dropoff"
                    type="text"
                    required
                    value={dropoff}
                    onChange={(e) => setDropoff(e.target.value)}
                    placeholder="Ví dụ: Sân bay Chu Lai, Đà Nẵng, Cảng Sa Kỳ, Bệnh viện..."
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#00B5AD] focus:ring-2 focus:ring-[#00B5AD]/20 text-sm"
                  />
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {QUICK_DROPOFFS.map((loc) => (
                      <button
                        key={loc}
                        type="button"
                        onClick={() => setDropoff(loc)}
                        className="px-2.5 py-1 rounded-md bg-[#E6F8F7]/80 hover:bg-[#E6F8F7] text-xs font-medium text-[#006661] border border-[#00B5AD]/30 transition-colors cursor-pointer"
                      >
                        + {loc}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block text-sm font-semibold text-slate-800 mb-1.5">
                    Thời gian đón *
                  </span>
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <button
                      type="button"
                      onClick={() => setTimingMode('now')}
                      className={`px-4 py-2 rounded-lg text-sm font-semibold border transition-colors cursor-pointer ${
                        timingMode === 'now'
                          ? 'bg-[#006661] text-white border-[#006661]'
                          : 'bg-white text-slate-700 border-slate-300 hover:bg-[#E6F8F7]'
                      }`}
                    >
                      Đón ngay (5–10 phút)
                    </button>
                    <button
                      type="button"
                      onClick={() => setTimingMode('schedule')}
                      className={`px-4 py-2 rounded-lg text-sm font-semibold border transition-colors cursor-pointer ${
                        timingMode === 'schedule'
                          ? 'bg-[#006661] text-white border-[#006661]'
                          : 'bg-white text-slate-700 border-slate-300 hover:bg-[#E6F8F7]'
                      }`}
                    >
                      Hẹn giờ đón trước
                    </button>
                  </div>

                  {timingMode === 'schedule' && (
                    <input
                      id="booking-time"
                      type="datetime-local"
                      value={scheduledTime}
                      onChange={(e) => setScheduledTime(e.target.value)}
                      className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 font-mono-tabular text-sm focus:outline-none focus:border-[#00B5AD] focus:ring-2 focus:ring-[#00B5AD]/20"
                    />
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-notes"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Ghi chú thêm (số người, hành lý, xe 4 hay 7 chỗ...)
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Ví dụ: Đi xe ghép 2 người hoặc cần xe 7 chỗ có nhiều vali..."
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#00B5AD] focus:ring-2 focus:ring-[#00B5AD]/20 text-sm"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-3">
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#00A8A0] hover:bg-[#006661] text-white font-bold text-base transition-colors cursor-pointer shadow-sm"
                  >
                    Tạo Thông Tin Gửi Zalo
                  </button>
                  <span className="text-xs text-slate-600">
                    Hoặc gọi nhanh{' '}
                    <a
                      href={`tel:${BRAND.hotlineRaw}`}
                      className="font-mono-tabular font-bold text-[#006661] underline"
                    >
                      {BRAND.hotlineDisplay}
                    </a>
                  </span>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: Prominent Xanh SM Hotline Card + Map of Bình Sơn – Quảng Ngãi */}
          <div className="lg:col-span-5 space-y-6">
            {/* Prominent Hotline & Zalo Card */}
            <div className="rounded-2xl bg-[#006661] text-white p-6 sm:p-7 border border-[#004D49] shadow-sm">
              <p className="text-xs font-semibold text-[#99F6E4] mb-1">
                Tổng đài gọi xe & báo giá trực tiếp 24/7
              </p>
              <a
                href={`tel:${BRAND.hotlineRaw}`}
                className="block font-mono-tabular text-4xl sm:text-[2.6rem] font-extrabold text-white hover:text-[#99F6E4] transition-colors mb-4 leading-none"
              >
                {BRAND.hotlineDisplay}
              </a>
              <p className="text-sm text-teal-50/90 leading-relaxed mb-6">
                Tài xế Sỹ Moon trực tiếp nghe máy 24/7, báo giá minh bạch và điều xe gần nhất đến đón quý khách tại Bình Sơn – Quảng Ngãi.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={`tel:${BRAND.hotlineRaw}`}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-[#00A8A0] hover:bg-[#008C85] text-white font-bold text-sm transition-colors whitespace-nowrap shadow-sm"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Gọi ngay</span>
                </a>
                <a
                  href={BRAND.zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-white hover:bg-[#E6F8F7] text-[#006661] font-bold text-sm transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Nhắn Zalo</span>
                </a>
              </div>
            </div>

            {/* Map of Bình Sơn – Quảng Ngãi */}
            <div className="rounded-2xl bg-white border border-[#00B5AD]/25 overflow-hidden">
              <div className="p-5 border-b border-slate-100">
                <div className="flex items-center gap-2 text-[#006661] font-display font-bold text-base mb-1">
                  <MapPin className="w-4 h-4 text-[#00A8A0] shrink-0" />
                  <span>Bản đồ khu vực Bình Sơn – Quảng Ngãi</span>
                </div>
                <p className="text-xs text-slate-600 mb-3">
                  Chọn khu vực trọng điểm để xem vị trí trên bản đồ:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {MAP_LOCATIONS.map((loc) => (
                    <button
                      key={loc.id}
                      type="button"
                      onClick={() => setSelectedMapLoc(loc)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        selectedMapLoc.id === loc.id
                          ? 'bg-[#00A8A0] text-white'
                          : 'bg-[#E6F8F7] text-[#006661] hover:bg-[#006661] hover:text-white'
                      }`}
                    >
                      {loc.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="relative h-64 sm:h-72 bg-slate-100">
                <iframe
                  title={`Bản đồ ${selectedMapLoc.label}`}
                  src={mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                />
              </div>

              <div className="px-5 py-3 bg-[#E6F8F7]/60 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-800">
                  {selectedMapLoc.label}
                </span>
                <span className="font-semibold text-[#006661]">
                  {selectedMapLoc.eta}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
