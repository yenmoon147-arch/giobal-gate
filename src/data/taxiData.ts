export const BRAND = {
  wordmark: 'TAXI XANH BÌNH SƠN',
  fullName: 'TỔNG ĐÀI TAXI XANH BÌNH SƠN – QUẢNG NGÃI',
  operator: 'Sỹ Moon',
  area: 'Bình Sơn – Quảng Ngãi',
  hotlineDisplay: '0345 555 801',
  hotlineRaw: '0345555801',
  zaloUrl: 'https://zalo.me/0345555801',
  hours: 'Phục vụ 24/7 cả Lễ, Tết',
};

export const IMAGES = {
  hero: '/src/assets/images/hero_electric_taxi_1796790786995.jpg',
  fleet4: '/src/assets/images/fleet_four_seater_1796790789372.jpg',
  fleet7: '/src/assets/images/fleet_seven_seater_1796790787470.jpg',
  airport: '/src/assets/images/service_airport_transfer_1796790790035.jpg',
  travel: '/src/assets/images/service_coastal_travel_1796790789428.jpg',
  hospital: '/src/assets/images/service_hospital_care_1796790790032.jpg',
};

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  highlights: string[];
  bookingValue: string;
}

// Exact 6 services in the requested order
export const SERVICES: ServiceItem[] = [
  {
    id: 'taxi-4-7-cho',
    number: '01',
    title: 'Taxi 4 chỗ – 7 chỗ',
    summary:
      'Đáp ứng linh hoạt nhu cầu di chuyển nội huyện Bình Sơn, Khu kinh tế Dung Quất và đi các huyện trong tỉnh Quảng Ngãi bằng xe đời mới, sạch sẽ, êm ái.',
    highlights: [
      'Đón nhanh 5–10 phút tại Châu Ổ và các xã Bình Sơn',
      'Xe 4 chỗ gọn nhẹ hoặc 7 chỗ rộng rãi nhiều hành lý',
      'Không mùi xăng dầu, điều hòa mát sâu',
    ],
    bookingValue: 'Taxi 4 chỗ – 7 chỗ',
  },
  {
    id: 'xe-ghep-qn-dn',
    number: '02',
    title: 'Xe ghép Quảng Ngãi ↔ Đà Nẵng',
    summary:
      'Chuyến ghép tiện lợi, tiết kiệm chi phí chạy liên tục hai chiều giữa Bình Sơn – Quảng Ngãi và Đà Nẵng, đón trả tận nhà đúng giờ.',
    highlights: [
      'Đón tận nơi tại Bình Sơn, TP. Quảng Ngãi đi Đà Nẵng',
      'Lịch chạy linh hoạt sáng – trưa – chiều – tối',
      'Ghế ngồi thoải mái, hỗ trợ gửi hàng nhẹ kèm chuyến',
    ],
    bookingValue: 'Xe ghép Quảng Ngãi ↔ Đà Nẵng',
  },
  {
    id: 'san-bay-chu-lai-da-nang',
    number: '03',
    title: 'Đưa đón sân bay Chu Lai – Đà Nẵng',
    summary:
      'Chuyên tuyến đưa đón tận sảnh tại Sân bay Chu Lai và Sân bay Quốc tế Đà Nẵng. Chủ động theo dõi giờ hạ cánh, đón đúng hẹn 24/7.',
    highlights: [
      'Từ Bình Sơn đi Chu Lai chỉ khoảng 25–30 phút',
      'Theo dõi chuyến bay thực tế, hỗ trợ bốc xếp hành lý',
      'Nhận đặt xe trước chuyến bay sáng sớm hoặc đêm muộn',
    ],
    bookingValue: 'Đưa đón sân bay Chu Lai – Đà Nẵng',
  },
  {
    id: 'xe-du-lich-di-tinh',
    number: '04',
    title: 'Xe du lịch – đi tỉnh',
    summary:
      'Phục vụ gia đình, nhóm bạn đi cảng Sa Kỳ (đảo Lý Sơn), biển Mỹ Khê, Gành Yến, Hội An, Đà Nẵng, Quy Nhơn và các tỉnh lân cận.',
    highlights: [
      'Tài xế bản địa rành đường, tư vấn điểm dừng hợp lý',
      'Linh hoạt lịch trình đi 1 chiều, khứ hồi hoặc trọn ngày',
      'Xe sạch sẽ, phù hợp nhóm gia đình có trẻ nhỏ',
    ],
    bookingValue: 'Xe du lịch – đi tỉnh',
  },
  {
    id: 'dua-don-benh-vien',
    number: '05',
    title: 'Đưa đón bệnh viện',
    summary:
      'Đón tận nhà từ sáng sớm đi Trung tâm Y tế Bình Sơn, BV Đa khoa Quảng Ngãi, BV Phúc Hưng, BV Đà Nẵng và BV Ung Bướu Đà Nẵng.',
    highlights: [
      'Lái xe điềm đạm, êm ái cho người cao tuổi và bệnh nhân',
      'Hỗ trợ đón đúng cổng bệnh viện khi khám xong',
      'Phục vụ cả chuyến cấp cứu hoặc tái khám định kỳ',
    ],
    bookingValue: 'Đưa đón bệnh viện',
  },
  {
    id: 'nhan-lai-ho-o-to',
    number: '06',
    title: 'Nhận lái hộ ô tô',
    summary:
      'Tài xế kinh nghiệm, bằng lái đầy đủ đến tận nơi lái xe của quý khách về nhà an toàn sau tiệc liên hoan hoặc di chuyển đường dài.',
    highlights: [
      'Bảo mật thông tin và giữ gìn cẩn thận xe của khách',
      'Thành thạo xe số sàn, số tự động và xe điện',
      'Có mặt nhanh tại Bình Sơn, Dung Quất và Quảng Ngãi',
    ],
    bookingValue: 'Nhận lái hộ ô tô',
  },
];

export interface RouteReference {
  route: string;
  distance: string;
  serviceType: string;
  serviceValue: string;
  policyNote: string;
}

export const ROUTE_REFERENCES: RouteReference[] = [
  {
    route: 'Bình Sơn (Châu Ổ / Dung Quất) ↔ Sân bay Chu Lai',
    distance: '~18 – 26 km',
    serviceType: 'Xe 4 chỗ / 7 chỗ riêng',
    serviceValue: 'Đưa đón sân bay Chu Lai – Đà Nẵng',
    policyNote: 'Báo giá trọn gói trước khi đi · Đón tận sảnh',
  },
  {
    route: 'Bình Sơn – Quảng Ngãi ↔ TP. Đà Nẵng',
    distance: '~110 – 120 km',
    serviceType: 'Xe ghép hoặc bao xe 4 – 7 chỗ',
    serviceValue: 'Xe ghép Quảng Ngãi ↔ Đà Nẵng',
    policyNote: 'Đón trả tận nhà · Liên hệ trực tiếp để chốt ghế/chuyến',
  },
  {
    route: 'Bình Sơn ↔ Cảng Sa Kỳ (đi đảo Lý Sơn)',
    distance: '~25 – 32 km',
    serviceType: 'Xe 4 chỗ / 7 chỗ',
    serviceValue: 'Xe du lịch – đi tỉnh',
    policyNote: 'Đón sớm kịp giờ tàu cao tốc · Hỗ trợ hành lý',
  },
  {
    route: 'Bình Sơn ↔ TP. Quảng Ngãi / Bệnh viện Đa khoa tỉnh',
    distance: '~22 – 28 km',
    serviceType: 'Taxi 4 – 7 chỗ / Đưa đón khám bệnh',
    serviceValue: 'Đưa đón bệnh viện',
    policyNote: 'Báo giá rõ ràng · Hỗ trợ lịch chờ đón khứ hồi',
  },
  {
    route: 'Bình Sơn ↔ Sân bay Đà Nẵng / Bệnh viện Đà Nẵng',
    distance: '~115 – 125 km',
    serviceType: 'Xe 4 chỗ / 7 chỗ trọn gói',
    serviceValue: 'Đưa đón sân bay Chu Lai – Đà Nẵng',
    policyNote: 'Đi cao tốc nhanh chóng · Thỏa thuận giá ưu đãi 2 chiều',
  },
  {
    route: 'Nhận lái hộ ô tô theo yêu cầu',
    distance: 'Nội huyện & đi tỉnh',
    serviceType: 'Tài xế lái hộ',
    serviceValue: 'Nhận lái hộ ô tô',
    policyNote: 'Thỏa thuận trực tiếp theo quãng đường & thời gian',
  },
];

export const MAP_LOCATIONS = [
  {
    id: 'chau-o',
    label: 'Thị trấn Châu Ổ',
    query: 'Thị trấn Châu Ổ, Bình Sơn, Quảng Ngãi',
    eta: 'Khu vực trung tâm Bình Sơn',
  },
  {
    id: 'dung-quat',
    label: 'KKT Dung Quất',
    query: 'Khu kinh tế Dung Quất, Bình Sơn, Quảng Ngãi',
    eta: 'Phục vụ 24/7 khu công nghiệp',
  },
  {
    id: 'sa-ky',
    label: 'Cảng Sa Kỳ',
    query: 'Cảng Sa Kỳ, Bình Châu, Bình Sơn, Quảng Ngãi',
    eta: 'Tuyến du lịch đảo Lý Sơn',
  },
  {
    id: 'chu-lai',
    label: 'Sân bay Chu Lai',
    query: 'Sân bay Chu Lai, Núi Thành, Quảng Nam',
    eta: 'Tuyến đưa đón sân bay',
  },
];

export const QUICK_PICKUPS = [
  'Thị trấn Châu Ổ, Bình Sơn',
  'Khu kinh tế Dung Quất',
  'Nhà máy Lọc dầu Dung Quất',
  'Chợ Bình Sơn',
];

export const QUICK_DROPOFFS = [
  'Sân bay Chu Lai',
  'TP. Đà Nẵng / Sân bay Đà Nẵng',
  'Cảng Sa Kỳ (đi Lý Sơn)',
  'BV Đa khoa Quảng Ngãi',
];
