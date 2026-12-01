export type ProjectCategory = 'Packaging & Print' | 'E-commerce & Ads' | 'Mascot & Character';

export interface GalleryPlate {
  url: string;
  caption: string;
  layout: 'wide' | 'pair';
}

export interface Project {
  id: string;
  plateNo: string;
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  category: ProjectCategory;
  year: string;
  client: string;
  role: string;
  scope: string;
  tools: string[];
  ndaNote?: string;
  coverImage: string;
  coverAspect: 'square' | 'landscape' | 'wide';
  galleryImages: GalleryPlate[];
  story: string;
  constraints: string[];
  aiVsHuman: {
    aiAssisted: string;
    humanCraft: string;
  };
  highlights: string[];
  behanceUrl?: string;
  featured: boolean;
}

export const projectsData: Project[] = [
  {
    id: 'p1',
    plateNo: '01',
    slug: 'milker-bank-2027',
    title: 'Milker Bank · Lịch Đinh Mùi 2027',
    shortTitle: 'Milker Bank',
    tagline:
      'Trạm bàn làm việc gỗ sồi 3 khu vực, lịch cotton 300gsm thay ruột chuẩn ESG cho khối ngân hàng.',
    category: 'Packaging & Print',
    year: '2026',
    client: 'Concept độc bản · Milker Bank (MKB)',
    role: 'Brand, Packaging & Print Designer',
    scope: 'Lịch để bàn ESG · Die-line · Icon SVG · Banner & EDM',
    tools: ['Illustrator', 'Photoshop', 'CMYK 300 DPI', 'Google Flow'],
    coverImage: '/images/projects/milker-bank-2027/cover.webp',
    coverAspect: 'square',
    galleryImages: [
      {
        url: '/images/projects/milker-bank-2027/production-sheet.webp',
        caption: 'Bản vẽ sản xuất 6 góc nhìn trạm gỗ sồi 3 khu vực (390 × 115 × 155 mm) kèm cổng USB-C phía sau.',
        layout: 'wide',
      },
      {
        url: '/images/projects/milker-bank-2027/macro-craft.webp',
        caption: 'Macro vân gỗ sồi FSC, vải kỹ thuật chống thấm Deep Navy, khắc laser MKB và giấy cotton 300gsm.',
        layout: 'pair',
      },
      {
        url: '/images/projects/milker-bank-2027/desk-setup.webp',
        caption: 'Ứng dụng thực tế tại bàn làm việc: lót ly, lịch A5 và đế tựa sạc không dây Qi 15W nằm gọn một khối.',
        layout: 'pair',
      },
      {
        url: '/images/projects/milker-bank-2027/weekly-notes.webp',
        caption: 'Mặt sau 13 thẻ lịch là lưới Weekly Priority & Notes bám mực bút bi, không làm bẩn mặt lịch tháng.',
        layout: 'pair',
      },
      {
        url: '/images/projects/milker-bank-2027/status-tab.webp',
        caption: 'Thẻ Trạng Thái Lật Deep Navy cài sau xấp lịch giúp đồng nghiệp nhận biết lúc đang họp hoặc tập trung.',
        layout: 'pair',
      },
      {
        url: '/images/projects/milker-bank-2027/gift-box.webp',
        caption: 'Hộp quà cứng Deep Navy ép kim đồng nhám biểu tượng đầu mèo Milker kèm bộ bao lì xì đồng bộ.',
        layout: 'pair',
      },
      {
        url: '/images/projects/milker-bank-2027/esg-refill.webp',
        caption: 'Mô hình Refillable chuẩn ESG: giữ nguyên đế gỗ sồi sang năm thứ hai, chỉ thay xấp ruột giấy phẳng.',
        layout: 'pair',
      },
    ],
    story:
      'Mình giải quyết 5 nỗi đau quen thuộc của lịch tặng doanh nghiệp (chiếm chỗ, khó ghi chú, logo quá phô, bỏ đi sau Tết) bằng một trạm gỗ sồi FSC 3 khu vực: lót ly vải chống thấm, lịch 2 mặt 300gsm kèm thẻ trạng thái và đế tựa sạc không dây, sang năm thứ hai chỉ cần thay xấp thẻ giấy.',
    constraints: [
      'Giữ Subtle Branding để nhân viên và khách VIP tự nguyện đặt trên bàn suốt 365 ngày.',
      'Chống lãng phí cuối năm bằng cấu trúc Refillable chuẩn ESG không lò xo nhựa.',
      'Đảm bảo chuẩn in CMYK 300 DPI, bleed 3mm và chính xác lịch Dương / Âm Việt Nam 2027.',
    ],
    aiVsHuman: {
      aiAssisted:
        'Dùng Google Flow thử ánh sáng studio, chất gỗ sồi FSC và bối cảnh bàn làm việc ngân hàng theo bảng màu 60/30/10.',
      humanCraft:
        'Nghiên cứu pain points, định hình cấu trúc trạm 3 khu vực, vẽ 3 phiên bản SVG đầu mèo Milker, dựng hệ lịch 26 mặt và thông số chế bản 300 DPI.',
    },
    highlights: [
      'Trạm gỗ sồi 3 khu vực kết hợp lót ly chống thấm, lịch 2 mặt và sạc không dây Qi 15W',
      'Bộ 3 SVG icon đầu mèo Milker cùng hệ màu Deep Navy, Ivory Cotton, Champagne Brass',
      'Đầy đủ thông số die-line hộp quà, thẻ trạng thái lật và bộ Refill Pack năm thứ 2',
    ],
    behanceUrl: 'https://www.behance.net/tieungoctran',
    featured: true,
  },
  {
    id: 'p2',
    plateNo: '02',
    slug: 'miu-miu-milker',
    title: 'Miu Miu × Milker · Packaging & Studio Ads',
    shortTitle: 'Miu Miu',
    tagline:
      'Bao bì túi giấy kraft mờ và chuỗi ảnh quảng cáo conceptual lấy cảm hứng từ bé mèo bò sữa Milker thật.',
    category: 'Packaging & Print',
    year: '2026',
    client: 'Concept độc bản · Muse: Milker',
    role: 'Art Direction, Packaging & Ad Visual Designer',
    scope: 'Bao bì · 10 Ảnh chiến dịch Studio · Social Mockups',
    tools: ['Photoshop', 'Illustrator', 'Google Flow', 'Editorial Layout'],
    coverImage: '/images/projects/miu-miu-milker/cover.webp',
    coverAspect: 'square',
    galleryImages: [
      {
        url: '/images/projects/miu-miu-milker/master-pouch.webp',
        caption: 'Bao bì túi giấy kraft mờ Miu Miu × Milker: sạch sẽ trên kệ và nổi bật ngay trên feed điện thoại.',
        layout: 'pair',
      },
      {
        url: '/images/projects/miu-miu-milker/kibble-silhouette.webp',
        caption: 'Food-styling overhead: hạt thức ăn đổ thành dáng mèo béo với thông điệp thành phần thật.',
        layout: 'pair',
      },
      {
        url: '/images/projects/miu-miu-milker/sunglasses.webp',
        caption: 'Khung macro cận mặt Milker đeo kính râm phản chiếu túi kem sữa dưới ánh đèn studio.',
        layout: 'pair',
      },
      {
        url: '/images/projects/miu-miu-milker/newspaper.webp',
        caption: 'Flat-lay tờ báo giấy The Daily Milker kể câu chuyện chú mèo kén ăn bỗng đòi thêm bát.',
        layout: 'pair',
      },
      {
        url: '/images/projects/miu-miu-milker/spotlight.webp',
        caption: 'Cảnh Spotlight Busted trên nền tối #141413 bắt khoảnh khắc mèo lén ôm túi lúc nửa đêm.',
        layout: 'pair',
      },
      {
        url: '/images/projects/miu-miu-milker/shadow-cat.webp',
        caption: 'Ánh sáng đèn snoot chiếu ngang tạo bóng hình mèo mập sau túi kem sữa trên phông ấm.',
        layout: 'pair',
      },
    ],
    story:
      'Lấy cảm hứng từ "giám đốc nếm thử" khó tính ở nhà là bé mèo bò sữa Milker, mình xây dựng trọn bộ nhận diện bao bì giấy kraft mờ tối giản kiểu boutique kết hợp 10 khung hình quảng cáo giàu chất kể chuyện trên phông xanh teal đồng nhất.',
    constraints: [
      'Giữ đồng nhất khuôn mặt và đốm lông đặc trưng của bé mèo thật xuyên suốt 10 bối cảnh.',
      'Tách khỏi lối mòn bao bì thức ăn thú cưng nhiều màu chói, giữ tinh thần tối giản sạch sẽ.',
      'Tối ưu khung ảnh vuông 1:1 và dọc 9:16 cho feed Instagram, Facebook và TikTok.',
    ],
    aiVsHuman: {
      aiAssisted:
        'Tạo 10 bối cảnh chụp studio ống kính 50mm đến 100mm giữ nhất quán diện mạo bé Milker và dáng túi kem sữa.',
      humanCraft:
        'Định hướng concept, mạch kể 4 hồi, thiết kế bao bì cùng hệ màu 60/30/10 (Teal, Kem sữa, Đen than, Hồng mũi mèo), viết copy và dàn trang 15 slide Behance.',
    },
    highlights: [
      'Nhận diện bao bì túi kraft mờ sạch mắt, nổi bật trên kệ lẫn trên feed quảng cáo',
      'Chuỗi 10 ảnh conceptual giàu cảm xúc từ hài hước đến chất thơ trên phông studio',
      'Bộ ứng dụng đa kênh Social Feed (Instagram, Facebook, TikTok) đồng nhất giọng điệu',
    ],
    behanceUrl: 'https://www.behance.net/tieungoctran',
    featured: true,
  },
  {
    id: 'p3',
    plateNo: '03',
    slug: 'korean-performance-ads',
    title: 'Korean Performance Ads System',
    shortTitle: 'Korean Ads',
    tagline:
      'Chuyển thể một chiến dịch sang 11 kích thước chuẩn Meta, Google, Naver, Kakao và dựng mới Finance Key Visual.',
    category: 'E-commerce & Ads',
    year: '2026',
    client: '2 Thương hiệu Hàn Quốc (NDA)',
    role: 'Performance Ads Creative Designer',
    scope: '15 File bàn giao · 11 Size Guide · Finance KV 1200×1200',
    tools: ['Adobe Photoshop', 'Size Guide System', 'Hangul Typography', 'Rembg & Outpaint'],
    ndaNote: 'Tên thương hiệu, logo và mã sản phẩm đã được ẩn danh theo thỏa thuận NDA.',
    coverImage: '/images/projects/korean-performance-ads/cover.webp',
    coverAspect: 'wide',
    galleryImages: [
      {
        url: '/images/projects/korean-performance-ads/multiformat.webp',
        caption: 'Chuyển thể từ bản gốc 1440×1800 sang đầy đủ các khung Meta, Google Display, Naver và Kakao.',
        layout: 'wide',
      },
      {
        url: '/images/projects/korean-performance-ads/extreme-ratios.webp',
        caption: 'Xử lý 3 khung mini siêu nhỏ (260×280, 314×300, 342×228) và bản Proposal 9:16 làm thêm ngoài đề bài.',
        layout: 'wide',
      },
      {
        url: '/images/projects/korean-performance-ads/finance-kv.webp',
        caption: 'Key Visual tài chính 1200×1200 tối ưu nhịp đọc 2 giây trên di động với lề an toàn 72px và chú thích pháp lý.',
        layout: 'wide',
      },
      {
        url: '/images/projects/korean-performance-ads/pipeline.webp',
        caption: 'Quy trình phân tách 100% ảnh sản phẩm thật và 3 điểm dùng AI phụ trợ có kiểm soát.',
        layout: 'wide',
      },
    ],
    story:
      'Dự án thiết kế remote cho hai thương hiệu tại Hàn Quốc (thời trang thể thao và tài chính). Từ một bản master 1440×1800, mình chuyển thể trọn vẹn 11 khung hình trải dài từ Meta, Google Display đến các tỷ lệ đặc thù siêu nhỏ của Naver và Kakao, đồng thời dựng mới một Key Visual tài chính tuân thủ chặt quy tắc pháp lý.',
    constraints: [
      'Tuyệt đối không dùng AI vẽ lại người mẫu hay làm biến dạng chất liệu vải sản phẩm thật.',
      'Lược bỏ toàn bộ chữ thừa ở 3 khung mini Naver/Kakao để mắt bắt thông điệp trong 1 giây.',
      'Dùng bộ font Hangul bản quyền thương mại (Pretendard, Gmarket Sans), giữ lề an toàn 72px và 2 dòng chú thích pháp lý bắt buộc.',
    ],
    aiVsHuman: {
      aiAssisted:
        'Chỉ dùng AI đúng 3 chỗ có kiểm soát: tách nền cho 2 banner mini bằng rembg, tạo cụm đồng xu Won 3D và mở rộng nền tuyết cho bản Proposal 9:16.',
      humanCraft:
        'Giữ nguyên 100% người mẫu và ảnh cận chất liệu gốc, dàn lại bố cục từng tỷ lệ theo Size Guide, kiểm tra từng ký tự Hangul, phân lớp PSD sạch và chủ động đề xuất bản 9:16.',
    },
    highlights: [
      '15 file bàn giao đầy đủ JPG, PSD phân lớp sạch và Production Note',
      'Xử lý chuẩn xác các tỷ lệ khó trên Naver GFA, Smart Channel và Kakao Bizboard',
      'Finance KV 1200×1200 đạt nhịp đọc 2 giây trên di động với vùng an toàn 72px',
    ],
    behanceUrl: 'https://www.behance.net/tieungoctran',
    featured: true,
  },
  {
    id: 'p4',
    plateNo: '04',
    slug: 'vanibot-mascot',
    title: 'VaniBot · Brand Mascot System',
    shortTitle: 'VaniBot',
    tagline:
      'Hệ thống linh vật chibi cho đội ngũ sáng tạo: bảng tỷ lệ, turnaround đa góc, biểu cảm và bộ sticker nội bộ.',
    category: 'Mascot & Character',
    year: '2026',
    client: 'Dự án cá nhân · Brand Character',
    role: 'Character & Visual System Designer',
    scope: 'Character Sheet · Turnaround · Emotions · Sticker Pack',
    tools: ['Wacom Tablet', 'Adobe Illustrator', 'Photoshop', 'Character System'],
    coverImage: '/images/projects/vanibot-mascot/cover.webp',
    coverAspect: 'landscape',
    galleryImages: [
      {
        url: '/images/projects/vanibot-mascot/turnaround.webp',
        caption: 'Character turnaround đa góc nhìn giữ nhất quán tỷ lệ chibi 2:1 và chi tiết antenna coral.',
        layout: 'pair',
      },
      {
        url: '/images/projects/vanibot-mascot/stickers.webp',
        caption: 'Bộ sticker ứng dụng thực tế cho giao tiếp nội bộ, bài viết Substack và slide thuyết trình.',
        layout: 'pair',
      },
      {
        url: '/images/projects/vanibot-mascot/emotions.webp',
        caption: 'Hệ thống biểu cảm trên màn hình mặt LED đen bo cong với highlight mắt tròn đặc trưng.',
        layout: 'wide',
      },
      {
        url: '/images/projects/vanibot-mascot/poses.webp',
        caption: 'Bộ tư thế hành động gắn cùng bút stylus, bảng vẽ, hộp hàng và laptop trong quy trình sáng tạo.',
        layout: 'wide',
      },
    ],
    story:
      'Xây dựng gương mặt đại diện thân thiện cho môi trường thiết kế ứng dụng công nghệ. VaniBot kết hợp dáng tròn mềm kiểu đồ chơi sưu tầm gashapon với màn hình mắt LED biểu cảm linh hoạt, đủ sắc nét ở kích thước sticker nhỏ lẫn ấn phẩm truyền thông.',
    constraints: [
      'Tỷ lệ chibi 2:1 và silhouette gọn để nhận diện rõ ngay cả ở kích thước sticker chat.',
      'Giữ nhất quán bảng màu Coral Red, Warm White và Ink Black qua mọi góc nhìn.',
      'Mở rộng mượt từ character sheet sang biểu cảm, tư thế làm việc và bộ sticker thực tế.',
    ],
    aiVsHuman: {
      aiAssisted:
        'Khám phá nhanh các biến thể chất liệu nhựa mờ, ánh sáng mềm và dáng đồ chơi gashapon ở bước phác thảo hướng đi.',
      humanCraft:
        'Thiết lập quy chuẩn nhân vật (tỷ lệ 2:1, antenna coral, khăn quàng, mắt LED), chuẩn hóa góc xoay turnaround, bộ biểu cảm, tư thế cùng đạo cụ thiết kế.',
    },
    highlights: [
      'Bộ Character Sheet và Turnaround đa góc nhìn nhất quán từng chi tiết',
      'Hệ thống biểu cảm và tư thế gắn liền với đạo cụ của người làm thiết kế',
      'Bộ Sticker Pack sẵn sàng ứng dụng cho truyền thông nội bộ, slide và mạng xã hội',
    ],
    behanceUrl: 'https://www.behance.net/tieungoctran',
    featured: true,
  },
];
