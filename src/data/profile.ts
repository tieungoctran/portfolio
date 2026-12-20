export interface GoldenMetric {
  value: string;
  label: string;
  note: string;
}

export interface WatercolorTool {
  id: string;
  name: string;
  role: string;
  icon: string;
}

export interface CraftPillar {
  id: string;
  code: string;
  title: string;
  shortQuote: string;
  fullStory: string;
  proofBadge: string;
}

export interface NoteArticle {
  id: string;
  title: string;
  platform: 'Substack' | 'LinkedIn';
  readTime: string;
  excerpt: string;
  url: string;
}

export interface DeskHotspot {
  id: string;
  label: string;
  platform: string;
  handle: string;
  url: string;
  leftPct: number;
  topPct: number;
}

export const PROFILE = {
  name: 'Trần Tiểu Ngọc',
  nickname: 'Tiểu Ngọc',
  role: 'E-commerce Graphic Designer',
  taglineVi: 'Đủ đẹp để muốn cầm về.',
  taglineEn: 'Made to be held and bought.',
  summary: 'Thiết kế hình ảnh sản phẩm và quảng cáo cho thương mại điện tử.',
  subRole: 'Meta & Google Ad Creatives · Website & Email Design · POD Artwork',
  location: 'Thủ Đức, TP. Hồ Chí Minh, Việt Nam',
  locationShort: 'Thủ Đức, TP. HCM, VN',
  birthYear: 2000,
  zodiac: 'Song Ngư (Pisces)',
  education: {
    period: '2018 – 2022',
    degree: 'Cử nhân Thiết kế Đồ họa và Truyền thông',
    school: 'Đại học Công nghệ Kỹ thuật TP.HCM (HCMUTE)',
  },
  experience: {
    period: '08/2022 – Hiện tại (4+ năm)',
    role: 'Graphic Designer',
    company: 'Vani Ecommerce · Cross-border Print-on-Demand (US/EU)',
    summary:
      'Phụ trách thiết kế file in sản phẩm 300 DPI cho đơn hàng D2C, Etsy, Amazon, đồng thời sản xuất Ad Creatives cho Meta & Google Ads, banner website, cover email Klaviyo và bộ mockup 2D/3D duyệt khách.',
    highlights: [
      'Dự án D2C 3 thương hiệu E-commerce (Q3–Q4/2025): phụ trách toàn bộ thiết kế sản phẩm và visual quảng cáo, đóng góp vào ~$25,000 USD lợi nhuận của team D2C trong Q4/2025.',
      '6,500+ thiết kế hoàn thành trong 4+ năm (file in, Ad Creatives, banner, mockup; trung bình hơn 1,500 file mỗi năm) trên các niche Anime, Racing, Sport, Music.',
      'Tự viết Photoshop Actions (.atn) & JavaScript Scripts (.jsx) ghép mockup, xuất file in 300 DPI và đặt tên theo SKU, giảm ~40% thời gian sản xuất và 99% lỗi đặt tên file.',
      'Kiểm soát chế bản CMYK/RGB 300 DPI và tách Halftone DTG, giữ tỷ lệ hoàn trả do lỗi in ấn dưới 0.4%.',
      'Thiết kế 15+ mẫu email Klaviyo đạt tỷ lệ mở trung bình 28% (cao hơn mức chuẩn ngành 21%).',
    ],
  },
  email: 'ngoctt.design@gmail.com',
  phoneMasked: 'Có sẵn trong CV',
  cvRequestUrl: 'mailto:ngoctt.design@gmail.com?subject=Nh%E1%BA%ADn%20CV%20Tr%E1%BA%A7n%20Ti%E1%BB%83u%20Ng%E1%BB%8Dc',
  website: 'https://tieungoc.site',
  skills: [
    'Meta & Google Ad Creatives',
    'Website & Email Design (Klaviyo)',
    'POD Artwork 300 DPI',
    'Mockup 2D/3D & POSM',
    'Wacom Hand-Drawn Craft',
    'Photoshop Actions & Scripts (.jsx)',
    'Print QC & Halftone DTG',
    'AI-Accelerated Ideation',
    'Brand Visual Support',
  ],
};

export const GOLDEN_METRICS: GoldenMetric[] = [
  { value: '6,500+', label: 'Thiết kế 4+ năm', note: 'File in POD, Ad Creatives, banner & mockup' },
  { value: '~$25,000', label: 'Lợi nhuận team D2C', note: 'Q4/2025 với 3 thương hiệu E-commerce' },
  { value: '-40%', label: 'Thời gian sản xuất', note: 'Nhờ Photoshop Actions & Scripts (.jsx)' },
  { value: '<0.4%', label: 'Tỷ lệ lỗi in ấn', note: 'Soi tách màu CMYK / Halftone chuẩn xưởng' },
];

export const WATERCOLOR_TOOLS: WatercolorTool[] = [
  { id: 'ps', name: 'Adobe Photoshop', role: 'Retouch, Mockup 2D/3D & Chế bản 300 DPI', icon: '/art/tool-ps.webp' },
  { id: 'ai', name: 'Adobe Illustrator', role: 'Vector Logo, Bao bì Die-line & Typography', icon: '/art/tool-ai.webp' },
  { id: 'wacom', name: 'Bảng vẽ Wacom', role: 'Vẽ minh họa thủ công & hoàn thiện nét độc bản', icon: '/art/tool-wacom.webp' },
  { id: 'figma', name: 'Figma & UI Layout', role: 'Dàn trang E-commerce, Storefront & Email System', icon: '/art/tool-figma.webp' },
  { id: 'gen', name: 'AI Có Gu', role: 'Firefly, ChatGPT Image, Claude, Gemini, FLUX.1 (x3 ý tưởng)', icon: '/art/tool-gen.webp' },
  { id: 'script', name: 'Automation (.jsx)', role: 'Actions (.atn) & ExtendScript (-40% thời gian, 99% chuẩn SKU)', icon: '/art/tool-script.webp' },
];

export const CRAFT_PILLARS: CraftPillar[] = [
  {
    id: 'p-insight',
    code: '01 · INSIGHT & TREND',
    title: 'Đọc đúng người mua trước khi đặt bút',
    shortQuote:
      'Người ta mua một chiếc áo, lon nước hay hộp quà vì thấy câu chuyện của chính mình trong từng nét vẽ.',
    fullStory:
      'Tại Vani Ecommerce, mình dùng Claude, ChatGPT và Gemini để tổng hợp nhanh xu hướng thị trường US/EU/VN và ngôn ngữ từng ngách (Anime, Racing, Sport, Music). Nhưng chọn góc tiếp cận nào để chạm đúng cảm xúc khách hàng thì luôn do con người quyết định.',
    proofBadge: '6,500+ thiết kế · US / EU / VN',
  },
  {
    id: 'p-ai',
    code: '02 · AI CÓ CHỌN LỌC',
    title: 'Mình cầm lái, AI tăng tốc x3 ở khâu thử hướng',
    shortQuote:
      'Adobe Firefly, ChatGPT Image, FLUX.1 và Banana Pro giúp thử ánh sáng và bố cục nhanh gấp 3 lần.',
    fullStory:
      'Thay vì để AI quyết định thẩm mỹ và tạo ra sản phẩm đại trà, mình khóa bảng màu 60/30/10, kiểm soát góc máy studio và lọc bỏ toàn bộ phương án rập khuôn trước khi đưa vào hoàn thiện thủ công.',
    proofBadge: 'Nhanh gấp 3x khâu lên ý tưởng',
  },
  {
    id: 'p-wacom',
    code: '03 · ĐÔI TAY WACOM & PRINT QC',
    title: 'Tỉ mỉ từng điểm ảnh để xưởng in chạy trơn tru',
    shortQuote:
      'Bản cuối luôn đi qua bảng vẽ Wacom, kiểm tra lưới tách tram DTG 45 LPI và hệ màu CMYK 300 DPI.',
    fullStory:
      'Tính cầu toàn của một cô gái Song Ngư giúp mình soi rất kỹ vùng bleed, khoảng cách chữ nhỏ trên nhãn 500ml và độ tương phản khi in lên vải hay giấy cotton. Nhờ vậy tỷ lệ hoàn trả do lỗi in giữ dưới 0.4%.',
    proofBadge: 'Lỗi in ấn <0.4%',
  },
  {
    id: 'p-script',
    code: '04 · DESIGNOPS & AUTOMATION',
    title: 'Việc lặp lại giao cho Photoshop Script (.jsx)',
    shortQuote:
      'Tự viết Actions và ExtendScript ghép mockup hàng loạt, xuất 300 DPI và đặt tên chuẩn SKU.',
    fullStory:
      'Khi cả team phải xử lý hàng nghìn đơn hàng mùa cao điểm Q3–Q4, mình viết bộ Photoshop Actions (.atn) và JavaScript Scripts (.jsx) để giải phóng thao tác lặp lại. Kết quả: giảm ~40% thời gian sản xuất và giảm 99% lỗi đặt tên file.',
    proofBadge: '-40% thời gian · -99% lỗi SKU',
  },
];

export const NOTES_DATA: NoteArticle[] = [
  {
    id: 'n1',
    title: 'Chuyện cô gái Song Ngư làm thiết kế cho 3 thương hiệu D2C đạt ~$25,000 lợi nhuận quý',
    platform: 'Substack',
    readTime: '6 phút đọc',
    excerpt:
      'Làm E-commerce & POD cho thị trường US/EU phải giải được hai bài toán cùng lúc: đủ đẹp để người ta dừng ngón tay và đủ rõ để chốt đơn.',
    url: 'https://tieungoc.substack.com/',
  },
  {
    id: 'n2',
    title: 'Cách một Designer không rành code tự viết Photoshop Scripts giảm 40% thời gian làm mockup',
    platform: 'LinkedIn',
    readTime: '5 phút đọc',
    excerpt:
      'Đừng để thao tác xuất 100 file in và đổi tên SKU bào mòn lửa sáng tạo. Quy trình tự động hóa đơn giản bằng .atn và .jsx.',
    url: 'https://www.linkedin.com/in/tieungoc-design',
  },
  {
    id: 'n3',
    title: 'Overthinking nhưng làm siêu nhanh: Soi file in chuẩn xưởng cho 6,500+ thiết kế',
    platform: 'Substack',
    readTime: '7 phút đọc',
    excerpt:
      'Biến sự kỹ tính thành kỷ luật chế bản CMYK/RGB 300 DPI, tách lớp Halftone DTG 45 LPI để giữ tỷ lệ lỗi dưới 0.4%.',
    url: 'https://tieungoc.substack.com/',
  },
  {
    id: 'n4',
    title: 'Thiết kế Email Klaviyo đạt 28% tỷ lệ mở giữa tâm bão hộp thư quảng cáo',
    platform: 'LinkedIn',
    readTime: '4 phút đọc',
    excerpt:
      'Khách hàng chỉ lướt qua email trong đúng 3 giây trên điện thoại: cách chia nhịp đọc 600px/320px và đặt nút CTA rõ ràng.',
    url: 'https://www.linkedin.com/in/tieungoc-design',
  },
  {
    id: 'n5',
    title: 'Dùng AI có gu trong quy trình sản xuất thật mà không đánh mất nét tay Wacom',
    platform: 'Substack',
    readTime: '5 phút đọc',
    excerpt:
      'AI hỗ trợ dựng bối cảnh và ánh sáng thử nghiệm, còn câu chuyện sản phẩm, bảng thông số thật và nét vẽ hoàn thiện vẫn thuộc về Designer.',
    url: 'https://tieungoc.substack.com/',
  },
  {
    id: 'n6',
    title: 'Khi một bộ bao bì được dựng từ bài toán bán hàng trên Shopee Mall & TikTok Shop',
    platform: 'LinkedIn',
    readTime: '5 phút đọc',
    excerpt:
      'Từ khoảng trống an toàn cho tem Freeship Xtra đến cách phối ảnh Before / After giữ chân người xem trên trang sản phẩm.',
    url: 'https://www.linkedin.com/in/tieungoc-design',
  },
];

export const DESK_HOTSPOTS: DeskHotspot[] = [
  {
    id: 'email',
    label: 'Gửi Email trực tiếp',
    platform: 'Email',
    handle: 'ngoctt.design@gmail.com',
    url: 'mailto:ngoctt.design@gmail.com?subject=Li%C3%AAn%20h%E1%BB%87%20t%E1%BB%AB%20Ph%E1%BB%91%20X%C6%B0%E1%BB%9Fng%20In%20S%C3%A0i%20G%C3%B2n',
    leftPct: 74,
    topPct: 79,
  },
  {
    id: 'behance',
    label: 'Xem hồ sơ Behance',
    platform: 'Behance',
    handle: '@tieungoctran',
    url: 'https://www.behance.net/tieungoctran',
    leftPct: 21,
    topPct: 76,
  },
  {
    id: 'linkedin',
    label: 'Kết nối LinkedIn',
    platform: 'LinkedIn',
    handle: '@tieungoc-design',
    url: 'https://www.linkedin.com/in/tieungoc-design',
    leftPct: 49,
    topPct: 76,
  },
  {
    id: 'substack',
    label: 'Đọc Substack',
    platform: 'Substack',
    handle: 'tieungoc.substack.com',
    url: 'https://tieungoc.substack.com/',
    leftPct: 83,
    topPct: 68,
  },
  {
    id: 'pinterest',
    label: 'Xem Moodboard Pinterest',
    platform: 'Pinterest',
    handle: '@tieungoc_design',
    url: 'https://www.pinterest.com/tieungoc_design',
    leftPct: 73,
    topPct: 58,
  },
];
