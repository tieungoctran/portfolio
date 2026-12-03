export type ProjectCategory = 'Packaging & Print' | 'E-commerce & Ads' | 'Mascot & Character';

export interface AnatomyCallout {
  id: string;
  side: 'left' | 'right';
  topPct: number;
  ax: number;
  ay: number;
  ex: number;
  lx: number;
  title: string;
  spec: string;
}

export interface AnatomyModeConfig {
  label: string;
  imageUrl: string;
  imageAlt: string;
  callouts: AnatomyCallout[];
}

export interface AnatomyMotionConfig {
  exploded: AnatomyModeConfig;
  anatomy: AnatomyModeConfig;
}

export interface GalleryPlate {
  url: string;
  caption: string;
  layout: 'wide' | 'pair';
  beforeAfter?: {
    beforeUrl: string;
    afterUrl: string;
    beforeLabel?: string;
    afterLabel?: string;
    initialPosition?: number;
  };
  anatomyMotion?: AnatomyMotionConfig;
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
  {
    id: 'p5',
    plateNo: '05',
    slug: 'tinh-energy-soda',
    title: 'TỈNH! · Clean Fruit Energy Soda',
    shortTitle: 'TỈNH! Soda',
    tagline:
      'Bao bì lon nhôm 330ml, bảng Nutrition Facts chuẩn FDA, hộp 6 lon D2C và hệ thống hình ảnh sàn TMĐT Việt Nam.',
    category: 'Packaging & Print',
    year: '2026',
    client: 'Concept độc bản · TỈNH! Beverage',
    role: 'Packaging, Prepress & Campaign Designer',
    scope: 'Lon 330ml 3 hương vị · Nutrition Facts · Hộp 6 lon · Key Visual & Sàn TMĐT',
    tools: ['Photoshop', 'Illustrator', 'Figma', 'CMYK 300 DPI', 'Google Flow'],
    coverImage: '/images/projects/tinh-energy-soda/cover.webp',
    coverAspect: 'landscape',
    galleryImages: [
      {
        url: '/images/projects/tinh-energy-soda/product-sheet.webp',
        caption: 'Bản vẽ 6 góc nhìn lon 330ml (Chính diện, Trái 90°, Mặt lưng dinh dưỡng, Phải 90°, Nắp bật và Nghiêng 3/4).',
        layout: 'wide',
      },
      {
        url: '/images/projects/tinh-energy-soda/can-trio-360.webp',
        caption: 'Trải nhãn 360° lon Thanh Long Đỏ & Chanh Dây: khóa tem 0 ĐƯỜNG bên trái và nhịp nối thân trụ nhôm.',
        layout: 'pair',
      },
      {
        url: '/images/projects/tinh-energy-soda/back-of-pack.webp',
        caption: 'Mặt sau chuẩn FDA với Calories 15, 0g Đường, 80mg Caffeine trà xanh, QR và mã vạch dựng dọc.',
        layout: 'pair',
      },
      {
        url: '/images/projects/tinh-energy-soda/nutrition-facts-spec.webp',
        caption: 'Bảng spec chế bản Nutrition Facts, danh sách thành phần tiếng Việt/Anh và ký hiệu tái chế nhôm ALU 41.',
        layout: 'wide',
      },
      {
        url: '/images/projects/tinh-energy-soda/box-sheet.webp',
        caption: 'Hộp xách 6 lon D2C Mix 3 vị phủ kraft mờ, đồng bộ thông số 15 kcal và mã vạch ở mặt sau.',
        layout: 'wide',
      },
      {
        url: '/images/projects/tinh-energy-soda/campaign-hero.webp',
        caption: 'Key Visual chiến dịch 16:9 kết hợp nhân vật thưởng thức cùng thông điệp tỉnh táo từ trái cây thật.',
        layout: 'wide',
      },
      {
        url: '/images/projects/tinh-energy-soda/kv-depth-splash.webp',
        caption: 'Poster xếp lớp typography khổng lồ sau tia nước ép bắn tung tăng chiều sâu thị giác.',
        layout: 'pair',
      },
      {
        url: '/images/projects/tinh-energy-soda/kv-genz-model.webp',
        caption: 'Key Visual góc máy rộng 20mm đưa lon TỈNH! ra tiền cảnh kết hợp bảng badge thông số rõ nét.',
        layout: 'pair',
      },
      {
        url: '/images/projects/tinh-energy-soda/split-retouch.webp',
        caption: 'So sánh tương tác Before / After: từ nhãn đồ họa phẳng sang ảnh retouch studio với nắng hắt, giọt lạnh và tia nước.',
        layout: 'pair',
        beforeAfter: {
          beforeUrl: '/images/projects/tinh-energy-soda/split-retouch-before.webp',
          afterUrl: '/images/projects/tinh-energy-soda/split-retouch-after.webp',
          beforeLabel: 'BEFORE · FLAT COLOR',
          afterLabel: 'AFTER · LIGHTING & SPLASH',
          initialPosition: 50,
        },
      },
      {
        url: '/images/projects/tinh-energy-soda/social-carousel.webp',
        caption: 'Slide bìa 4:5 giới thiệu trọn bộ 3 hương vị nhiệt đới trên nền Social Carousel.',
        layout: 'pair',
      },
      {
        url: '/images/projects/tinh-energy-soda/shopee-banner.webp',
        caption: 'Banner gian hàng Shopee Mall 1920×720 bố trí khoảng thở sạch cho cụm tiêu đề và nút hành động.',
        layout: 'wide',
      },
      {
        url: '/images/projects/tinh-energy-soda/tiktok-shop-flow.webp',
        caption: 'Mô phỏng 4 bước mua hàng thực tế trên TikTok Shop Mall Việt Nam từ video ngắn tới giỏ hàng.',
        layout: 'pair',
      },
      {
        url: '/images/projects/tinh-energy-soda/instagram-grid.webp',
        caption: 'Hệ thống lưới bài đăng Instagram 3 cột cân bằng giữa ảnh sản phẩm, poster và spec thông số.',
        layout: 'pair',
      },
    ],
    story:
      'Đặt ra bài toán tự chủ hoàn toàn cho một thương hiệu giải khát mới mang tên TỈNH!, mình xây dựng trọn bộ từ 3 mã hương vị nhiệt đới Việt Nam, bảng Nutrition Facts chuẩn FDA ở mặt lưng lon, hộp 6 lon D2C cho tới hệ thống banner Shopee Mall và luồng mua hàng TikTok Shop.',
    constraints: [
      'Khóa chặt vị trí logo TỈNH! và tem 0 ĐƯỜNG bên trái qua mọi góc xoay 360° và cả 3 hương vị.',
      'Đạt độ đọc sắc nét cho mặt sau lon (Calories 15, thành phần dựng dọc, ALU 41, mã QR và EAN-13).',
      'Bám sát vùng an toàn tem Xtra Freeship và thói quen lướt mua trên các sàn TMĐT Việt Nam.',
    ],
    aiVsHuman: {
      aiAssisted:
        'Dùng Google Flow thử nghiệm chất liệu giọt nước lạnh 100mm trên thân nhôm, ánh sáng studio và góc máy chiến dịch.',
      humanCraft:
        'Lên concept 3 hương vị, căn chuẩn 6 góc nhìn sản xuất, dàn bảng Nutrition Facts 15 kcal cho cả lon lẫn hộp 6 lon, dựng Key Visual và hệ khung sàn Shopee Mall / TikTok Shop.',
    },
    highlights: [
      'Bộ 3 SKU lon 330ml đồng nhất (Thanh Long Đỏ Chanh Dây, Xoài Xanh Muối Ớt, Dưa Hấu Bạc Hà)',
      'Bảng chế bản Nutrition Facts chuẩn FDA, mã vạch EAN-13 và hộp xách 6 lon D2C đồng bộ 15 kcal',
      'Hệ thống Key Visual chiến dịch cùng bộ khung Shopee Mall, TikTok Shop Mall và Social Ads 1:1 / 4:5 / 9:16',
    ],
    behanceUrl: 'https://www.behance.net/tieungoctran',
    featured: true,
  },
  {
    id: 'p6',
    plateNo: '06',
    slug: 'cu-meo-coldbrew',
    title: 'CÚ MÈO · Cold Brew Packaging & D2C System',
    shortTitle: 'CÚ MÈO',
    tagline:
      'Trọn bộ bao bì chai thủy tinh 500ml ủ lạnh 18 giờ, minh họa vẽ tay Wacom, trình diễn giải phẫu 16:9 và hệ kênh D2C & POD.',
    category: 'Packaging & Print',
    year: '2026',
    client: 'Concept độc bản · CÚ MÈO Sài Gòn',
    role: 'Packaging, Wacom Illustration & D2C Visual Designer',
    scope: 'Chai Apothecary 500ml 3 vị · Giải phẫu Motion 16:9 · Shopee Mall, Email, Ads & POD',
    tools: ['Wacom Tablet', 'Photoshop', 'Illustrator', 'Google Flow', '300 DPI / 45 LPI'],
    coverImage: '/images/projects/cu-meo-coldbrew/cover.webp',
    coverAspect: 'square',
    galleryImages: [
      {
        url: '/images/projects/cu-meo-coldbrew/backlit-den-da.webp',
        caption: 'Ảnh key visual Đen Đá 18H góc 0 độ chiếu sáng xuyên lưng làm nổi bật sắc cốt hổ phách và sáp niêm phong san hô.',
        layout: 'pair',
      },
      {
        url: '/images/projects/cu-meo-coldbrew/window-trio-40deg.webp',
        caption: 'Bộ 3 chai thủy tinh apothecary 500ml bên cửa sổ nắng sớm Sài Gòn cùng sổ phác thảo chì san hô và thẻ cổ 1:3.',
        layout: 'pair',
      },
      {
        url: '/images/projects/cu-meo-coldbrew/sku-cam-sa.webp',
        caption: 'SKU 01 Cam Sả Ủ Lạnh (18 kcal · 95 mg Caffeine): hiệu ứng khúc xạ ánh sáng qua ly đá phía trước nhãn.',
        layout: 'pair',
      },
      {
        url: '/images/projects/cu-meo-coldbrew/sku-cascara.webp',
        caption: 'SKU 02 Cascara Bụp Giấm (22 kcal · 45 mg Caffeine): khoảnh khắc rót dòng cốt hồng ngọc hòa cùng tonic.',
        layout: 'pair',
      },
      {
        url: '/images/projects/cu-meo-coldbrew/exploded-view.webp',
        caption: 'Sân khấu Giải phẫu & Motion sản phẩm 16:9: chuyển đổi tương tác giữa Exploded View 5 tầng và mặt cắt Product Anatomy.',
        layout: 'wide',
        anatomyMotion: {
          exploded: {
            label: 'Exploded View',
            imageUrl: '/images/projects/cu-meo-coldbrew/exploded-view.webp',
            imageAlt: 'Ảnh studio Exploded View bóc tách 5 lớp cấu kiện chai CÚ MÈO 500 ml',
            callouts: [
              { id: 'cap', side: 'left', topPct: 10, ax: 618, ay: 78, ex: 420, lx: 336, title: '01 · Nút Sáp Đỏ San Hô', spec: '#D34E36 Matte Seal · Chống Rò Rỉ' },
              { id: 'tag', side: 'right', topPct: 24, ax: 738, ay: 226, ex: 845, lx: 944, title: '02 · Dây Bi Đồng & Thẻ Cổ 1:3', spec: 'Brass Chain · Thẻ Hướng Dẫn 30s' },
              { id: 'label', side: 'left', topPct: 45, ax: 492, ay: 340, ex: 405, lx: 336, title: '03 · Nhãn Bế Tai Mèo 120gsm', spec: 'Cotton Mờ · Bền Ẩm Tủ Mát 2–6°C' },
              { id: 'bottle', side: 'right', topPct: 56, ax: 722, ay: 415, ex: 830, lx: 944, title: '04 · Chai Apothecary 500 ml', spec: 'Thủy Tinh Dày Optical · Đọng Sương' },
              { id: 'brew', side: 'left', topPct: 76, ax: 542, ay: 578, ex: 420, lx: 336, title: '05 · Cốt Ủ Lạnh 18H Cầu Đất', spec: 'Pha 1:3 Nước Lạnh · 0g Đường' },
            ],
          },
          anatomy: {
            label: 'Product Anatomy',
            imageUrl: '/images/projects/cu-meo-coldbrew/product-anatomy.webp',
            imageAlt: 'Ảnh mặt cắt kỹ thuật Product Anatomy chai CÚ MÈO 500 ml lọc mịn 18 giờ',
            callouts: [
              { id: 'wax', side: 'left', topPct: 12, ax: 604, ay: 108, ex: 430, lx: 336, title: '01 · Sáp Niêm Phong San Hô', spec: 'Burnt Coral Wax · Bảo Toàn Hương Khí' },
              { id: 'cotton', side: 'left', topPct: 44, ax: 554, ay: 372, ex: 420, lx: 336, title: '02 · Nhãn Cotton 120gsm & Mực Wacom', spec: 'Cắt Bế Tai Mèo · Bền Ẩm 2–6°C' },
              { id: 'neck', side: 'right', topPct: 13, ax: 682, ay: 108, ex: 825, lx: 944, title: '03 · Nắp Ren Kín & Vách Kính 3.5mm', spec: 'Ron Kín Khí Cold-Chain · Chặn Oxy Hóa' },
              { id: 'core', side: 'right', topPct: 48, ax: 714, ay: 418, ex: 835, lx: 944, title: '04 · Lõi Cốt Ủ Lạnh 18H Lọc Mịn', spec: 'Thuần Cà Phê Hổ Phách · Không Cặn · 0g Đường' },
              { id: 'punt', side: 'right', topPct: 79, ax: 726, ay: 628, ex: 835, lx: 944, title: '05 · Đáy Thủy Tinh Đúc Dày (Punt)', spec: 'Kính Dày Tán Sáng · Bền Vận Chuyển 2H' },
            ],
          },
        },
      },
      {
        url: '/images/projects/cu-meo-coldbrew/box-sheet.webp',
        caption: 'Hộp quà xách tay 3 chai (30 ly) bằng carton kraft mờ in 1 màu mực đen, đồng bộ khóa thông số mặt sau.',
        layout: 'wide',
      },
      {
        url: '/images/projects/cu-meo-coldbrew/shopee-storefront.webp',
        caption: 'Giao diện gian hàng Shopee Mall CÚ MÈO Official cùng banner splash cả 3 chai không cắt nắp/đáy và thẻ SKU.',
        layout: 'wide',
      },
      {
        url: '/images/projects/cu-meo-coldbrew/email-campaign.webp',
        caption: 'Chiến dịch Email Marketing đồng bộ giữa trình duyệt Desktop 600px và iOS Mail 320px với nút CTA rõ nét.',
        layout: 'wide',
      },
      {
        url: '/images/projects/cu-meo-coldbrew/kv-splash-4x5.webp',
        caption: 'Key Visual Ad 4:5 dùng tia cà phê ủ lạnh hổ phách và nước mát thuần khiết, nhấn mạnh 18H và 0g đường tinh.',
        layout: 'pair',
      },
      {
        url: '/images/projects/cu-meo-coldbrew/fb-ads-sponsored.webp',
        caption: 'Màn hình Facebook Ads định dạng Sponsored 4:5 tối ưu hook đọc 2 giây trên di động.',
        layout: 'pair',
      },
      {
        url: '/images/projects/cu-meo-coldbrew/ig-carousel-feed.webp',
        caption: 'Màn hình Instagram Carousel 1:1 kèm thanh Stories đồng bộ công thức pha 1:3 với nước lạnh và đá viên.',
        layout: 'pair',
      },
      {
        url: '/images/projects/cu-meo-coldbrew/tiktok-shop-9x16.webp',
        caption: 'Màn hình TikTok Shop 9:16 tuân thủ vùng an toàn cho neo giỏ hàng Combo 3 Chai và mô tả dưới.',
        layout: 'pair',
      },
      {
        url: '/images/projects/cu-meo-coldbrew/wacom-sketch-to-ink.webp',
        caption: 'Quy trình vẽ tay trên bảng vẽ Wacom: từ 3 bản phác chì san hô #D34E36 tới nét mực đen hoàn chỉnh.',
        layout: 'wide',
      },
      {
        url: '/images/projects/cu-meo-coldbrew/back-of-pack.webp',
        caption: 'Mặt sau nhãn chai dựng chuẩn 3x với bảng dinh dưỡng, mã vạch EAN-13, QR công thức 30 giây và ký hiệu GL 70.',
        layout: 'pair',
      },
      {
        url: '/images/projects/cu-meo-coldbrew/macro-craft.webp',
        caption: 'Ảnh macro 100mm thớ giấy cotton 120gsm, ánh ép kim chữ CÚ MÈO, nút sáp san hô và giọt sương lạnh.',
        layout: 'pair',
      },
      {
        url: '/images/projects/cu-meo-coldbrew/prepress-spec.webp',
        caption: 'Tờ Spec chế bản khóa cứng thông số cho cả 3 SKU (Cam Sả, Cascara, Đen Đá 18H) trước khi bình in.',
        layout: 'wide',
      },
      {
        url: '/images/projects/cu-meo-coldbrew/merch-tote-glass.webp',
        caption: 'Bộ POD Merch Capsule gồm túi Tote canvas 14oz, ly thủy tinh chia vạch 1:3 và đế lót ly ép.',
        layout: 'pair',
      },
      {
        url: '/images/projects/cu-meo-coldbrew/merch-tee.webp',
        caption: 'Áo thun Oversized 260gsm in lưng nét mực Wacom với thông điệp dành riêng cho dân chạy deadline.',
        layout: 'pair',
      },
      {
        url: '/images/projects/cu-meo-coldbrew/halftone-dtg-qc.webp',
        caption: 'Tờ tách kênh in DTG 300 DPI ở 45 LPI và quy chuẩn đặt tên file ExtendScript (.jsx) giảm 99% lỗi xuất xưởng.',
        layout: 'wide',
      },
    ],
    story:
      'Mình xây dựng trọn vẹn hệ sinh thái cho CÚ MÈO, thương hiệu cà phê ủ lạnh 18 giờ đóng chai thủy tinh 500ml dành cho người trẻ Sài Gòn làm việc khuya. Từ minh họa mực bút lông vẽ tay trên Wacom cho 3 vị đặc trưng (Cam Sả, Cascara Bụp Giấm, Đen Đá 18H), hộp kraft 30 ly, màn trình diễn Exploded View & Product Anatomy tương tác cho đến giao diện Shopee Mall, Email Campaign, Social Ads và bộ POD Merch tách tram 45 LPI.',
    constraints: [
      'Giữ trọn chất vẽ tay Wacom độc bản qua nét mèo tuxedo phán xét và khuôn nhãn bế tai mèo trên giấy cotton 120gsm.',
      'Khóa đồng nhất bảng thông số chế bản 3x (18 / 22 / 10 kcal, 0g đường, tỷ lệ pha 1:3 với nước lạnh hoặc tonic) xuyên suốt chai, hộp và Spec Sheet.',
      'Đảm bảo ảnh chiến dịch thuần tia cà phê ủ lạnh lọc mịn không sữa và đủ cả 3 chai nguyên vẹn trên banner Shopee Mall.',
    ],
    aiVsHuman: {
      aiAssisted:
        'Dùng Google Flow dựng bối cảnh studio giọt lạnh, ảnh tia nước splash thuần cà phê đen và 2 ảnh Exploded View / Product Anatomy làm nền trực quan.',
      humanCraft:
        'Phát triển concept CÚ MÈO Sài Gòn, vẽ tay Wacom toàn bộ linh vật 3 vị, dàn hệ chế bản 3x, lập trình sân khấu Giải phẫu & Motion 5 nhịp SVG tương tác, thiết kế 5 màn hình D2C thực tế và tách tram in DTG 45 LPI.',
    },
    highlights: [
      'Bộ 3 chai apothecary 500ml + hộp quà 30 ly + bộ nhãn 3x khóa cứng thông số chế bản & QR',
      'Sân khấu Exploded View 5 tầng & Product Anatomy tương tác với 5 nhịp vector SVG và thanh tua thời gian',
      'Trọn bộ 5 màn hình D2C thực tế (Shopee Mall, Email Campaign, Meta Ads, IG, TikTok Shop) & POD Merch tách tram 45 LPI',
    ],
    behanceUrl: 'https://www.behance.net/tieungoctran',
    featured: true,
  },
];
