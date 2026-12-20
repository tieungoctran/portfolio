export type ShopCategory = 'Packaging & Print' | 'E-commerce & Ads' | 'Mascot & Seasonal';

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

export interface QuonFlavorSku {
  id: string;
  code: string;
  name: string;
  note: string;
  price: string;
  kcal: string;
  gradient: string;
  accentHex: string;
  imageUrl: string;
}

export interface LixiItem {
  code: string;
  title: string;
  subtitle: string;
  imageUrl: string;
}

export interface LixiShowcaseConfig {
  posterA: string;
  posterB: string;
  posterBack: string;
  vnSet: LixiItem[];
  gzSet: LixiItem[];
}

export interface GalleryPlate {
  url: string;
  caption: string;
  layout: 'wide' | 'pair';
}

export interface ShopCaseStudy {
  id: string;
  shopOrder: string;
  slug: string;
  shopName: string;
  shopBadge: string;
  shopArt: string;
  shopAccent: string;
  title: string;
  shortTitle: string;
  tagline: string;
  category: ShopCategory;
  year: string;
  client: string;
  role: string;
  scope: string;
  tools: string[];
  ndaNote?: string;
  coverImage: string;
  shelfThumb?: string;
  bookCover?: string;
  spineColor?: string;
  spineText?: string;
  story: string;
  constraints: string[];
  aiVsHuman: {
    aiAssisted: string;
    humanCraft: string;
  };
  highlights: string[];
  beforeAfter?: {
    beforeUrl: string;
    afterUrl: string;
    beforeLabel: string;
    afterLabel: string;
    caption: string;
  };
  anatomyMotion?: AnatomyMotionConfig;
  quonFlavors?: QuonFlavorSku[];
  lixiShowcase?: LixiShowcaseConfig;
  gallery: GalleryPlate[];
}

export const SHOPS_DATA: ShopCaseStudy[] = [
  {
    id: 's1',
    shopOrder: '01',
    slug: 'tinh-energy-soda',
    shopName: 'Quầy Giải Khát TỈNH!',
    shopBadge: 'Before / After 60fps',
    shopArt: '/art/shop-01-tinh.webp',
    shopAccent: '#d34e36',
    title: 'TỈNH! · Clean Fruit Energy Soda',
    shortTitle: 'TỈNH! Soda',
    tagline:
      'Bao bì lon nhôm 330ml 3 hương vị nhiệt đới, bảng Nutrition Facts chuẩn FDA, hộp 6 lon D2C và bộ khung sàn TMĐT Việt Nam.',
    category: 'Packaging & Print',
    year: '2026',
    client: 'Concept độc bản · TỈNH! Beverage',
    role: 'Packaging, Prepress & Campaign Designer',
    scope: 'Lon 330ml 3 vị · FDA Nutrition Facts · Hộp 6 lon · Shopee Mall & TikTok Shop',
    tools: ['Photoshop', 'Illustrator', 'Figma', 'CMYK 300 DPI', 'Google Flow'],
    coverImage: '/projects/tinh-energy-soda/cover.webp',
    shelfThumb: '/projects/thumbs/thumb-01.webp',
    bookCover: '/projects/books/book-01.webp',
    spineColor: '#d9694c',
    spineText: '#fff8ec',
    story:
      'Xây dựng trọn vẹn bộ mặt cho thương hiệu nước tăng lực trái cây tự nhiên TỈNH! gồm 3 hương vị Việt Nam (Thanh Long Đỏ Chanh Dây, Xoài Xanh Muối Ớt, Dưa Hấu Bạc Hà), bảng thông số dinh dưỡng chuẩn FDA mặt lưng lon, hộp xách 6 lon D2C và chuỗi khung ảnh bán hàng Shopee Mall / TikTok Shop.',
    constraints: [
      'Khóa chặt vị trí logo TỈNH! và tem 0 ĐƯỜNG bên trái qua toàn bộ góc xoay 360 độ.',
      'Giữ độ sắc nét chữ nhỏ mặt sau lon (15 kcal, thành phần song ngữ, ALU 41, mã QR và EAN-13).',
      'Tuân thủ vùng an toàn cho tem Xtra Freeship và thói quen chốt đơn nhanh trên điện thoại.',
    ],
    aiVsHuman: {
      aiAssisted:
        'Thử nghiệm ánh sáng studio, độ đọng giọt nước lạnh ống kính 100mm và bối cảnh chiến dịch bằng Google Flow.',
      humanCraft:
        'Lên concept 3 hương vị, căn chuẩn bản vẽ sản xuất 6 góc, dàn bảng Nutrition Facts 15 kcal đồng nhất từ lon tới hộp 6 lon, retouch Before/After và dựng khung Shopee/TikTok Shop.',
    },
    highlights: [
      'Bộ 3 SKU lon 330ml đồng nhất ngôn ngữ thị giác và khóa nhãn 360 độ',
      'Thanh kéo tương tác Before / After 60fps chứng minh quy trình retouch ánh sáng & tia nước',
      'Bộ khung bán hàng đa sàn Shopee Mall 1920x720, TikTok Shop 4 bước và Instagram Grid',
    ],
    beforeAfter: {
      beforeUrl: '/projects/tinh-energy-soda/split-retouch-before.webp',
      afterUrl: '/projects/tinh-energy-soda/split-retouch-after.webp',
      beforeLabel: 'BEFORE · FLAT COLOR',
      afterLabel: 'AFTER · LIGHTING & SPLASH',
      caption: 'Kéo thanh trượt để so sánh từ nhãn đồ họa phẳng sang thành phẩm retouch studio có nắng hắt, giọt lạnh và tia nước.',
    },
    gallery: [
      { url: '/projects/tinh-energy-soda/product-sheet.webp', caption: 'Bản vẽ sản xuất 6 góc nhìn lon 330ml chuẩn tỷ lệ.', layout: 'wide' },
      { url: '/projects/tinh-energy-soda/can-trio-360.webp', caption: 'Trải nhãn 360 độ khóa chặt vị trí logo và tem 0 ĐƯỜNG.', layout: 'pair' },
      { url: '/projects/tinh-energy-soda/back-of-pack.webp', caption: 'Mặt sau chuẩn FDA 15 kcal, 80mg Caffeine trà xanh, QR và EAN-13.', layout: 'pair' },
      { url: '/projects/tinh-energy-soda/nutrition-facts-spec.webp', caption: 'Bảng thông số chế bản Nutrition Facts và ký hiệu tái chế ALU 41.', layout: 'wide' },
      { url: '/projects/tinh-energy-soda/box-sheet.webp', caption: 'Hộp xách 6 lon D2C Mix 3 vị đồng bộ thông số mặt lưng.', layout: 'wide' },
      { url: '/projects/tinh-energy-soda/campaign-hero.webp', caption: 'Key Visual chiến dịch 16:9 kết hợp nhân vật và sản phẩm.', layout: 'wide' },
      { url: '/projects/tinh-energy-soda/kv-depth-splash.webp', caption: 'Poster xếp lớp typography lớn sau tia nước ép tăng chiều sâu.', layout: 'pair' },
      { url: '/projects/tinh-energy-soda/kv-genz-model.webp', caption: 'Key Visual góc rộng 20mm ưu tiên đọc thông số trong 2 giây.', layout: 'pair' },
      { url: '/projects/tinh-energy-soda/shopee-banner.webp', caption: 'Banner gian hàng Shopee Mall 1920x720 sạch vùng chữ và nút CTA.', layout: 'wide' },
      { url: '/projects/tinh-energy-soda/tiktok-shop-flow.webp', caption: 'Luồng mua hàng 4 bước thực tế trên TikTok Shop Mall Việt Nam.', layout: 'pair' },
      { url: '/projects/tinh-energy-soda/instagram-grid.webp', caption: 'Hệ thống lưới Instagram 3 cột cân bằng giữa sản phẩm và thông số.', layout: 'pair' },
    ],
  },
  {
    id: 's2',
    shopOrder: '02',
    slug: 'quon-milk-tea',
    shopName: 'Tiệm Matcha QUỠN',
    shopBadge: 'Đổi 7 vị tương tác',
    shopArt: '/art/shop-02-quon.webp',
    shopAccent: '#2f421e',
    title: 'QUỠN · Matcha & Nông Sản Việt 7 Vị',
    shortTitle: 'QUỠN Matcha',
    tagline:
      'Ly PET trong 500ml in lụa trực tiếp, bảng thực đơn 7 vị Matcha phối nông sản và chuỗi poster Key Visual nắng sớm Sài Gòn.',
    category: 'Packaging & Print',
    year: '2026',
    client: 'Concept độc bản · QUỠN Tea',
    role: 'Brand, Packaging & Visual System Designer',
    scope: '7 SKU Matcha 500ml · Tem nhiệt 50x70mm · Bản vẽ 6 góc · Bộ KV chiến dịch',
    tools: ['Illustrator', 'Photoshop', 'Google Flow', '300 DPI Screenprint'],
    coverImage: '/projects/quon-milk-tea/00-master-cup.webp',
    shelfThumb: '/projects/thumbs/thumb-02.webp',
    bookCover: '/projects/books/book-02.webp',
    spineColor: '#5c7844',
    spineText: '#f7f2e6',
    story:
      'Từ trạng thái "quỡn" rảnh rỗi ngồi nhâm nhi trà sữa của người Sài Gòn, mình bỏ qua tay cầm giấy để dùng ly PET trong suốt in lụa mực kem sữa, phô diễn trọn tầng matcha, sữa tươi và trái cây theo tỷ lệ 30/20/50 cùng bộ thực đơn 7 vị đồng bộ từng milimet góc máy.',
    constraints: [
      'Khóa chặt 1 ly Master Cup nắp uống trực tiếp (không ống hút) cho toàn bộ 7 hương vị.',
      'Mực in lụa kem sữa ấm (#F6F1E6) phải đọc rõ trên cả 7 sắc độ trà từ xanh matcha đến tím việt quất.',
      'Đồng bộ giá Size M, lượng kcal và tem nhiệt 50x70mm mặt sau ly.',
    ],
    aiVsHuman: {
      aiAssisted:
        'Dựng studio ánh nắng xiên trên nền sáng #F4F0E8 và nhân bản giữ đúng cấu trúc ly 00-master-cup cho đủ 7 hương vị.',
      humanCraft:
        'Sáng tác tên thương hiệu QUỠN, logic tạo hình wordmark 4 ý, thiết kế hệ thống in lụa mặt sau + tem order 50x70mm và chỉ đạo 5 poster KV cùng bé mèo Milker.',
    },
    highlights: [
      'Bộ thực đơn tương tác 7 vị Matcha phối nông sản khóa chuẩn từng milimet ly mẫu',
      'Kỹ thuật in lụa trực tiếp mặt lưng ly + tem nhiệt order 50x70mm có ô tick đường đá',
      'Bộ 5 poster Key Visual phong cách Sài Gòn chill có sự góp mặt của bé mèo Milker',
    ],
    quonFlavors: [
      {
        id: 'sku-01',
        code: 'SKU 01',
        name: 'Matcha Original',
        note: 'Matcha Bảo Lộc nguyên chất đánh bọt mịn trên đá trong, không sữa.',
        price: '42.000đ',
        kcal: '65 kcal',
        gradient: 'linear-gradient(135deg, #1f3316 0%, #58752c 100%)',
        accentHex: '#58752c',
        imageUrl: '/projects/quon-milk-tea/sku-01-matcha-original.webp',
      },
      {
        id: 'sku-02',
        code: 'SKU 02',
        name: 'Matcha Latte',
        note: '55% Matcha Bảo Lộc hòa vân 45% sữa tươi thanh mát, vị cân bằng.',
        price: '48.000đ',
        kcal: '260 kcal',
        gradient: 'linear-gradient(135deg, #2f421e 0%, #788c3c 100%)',
        accentHex: '#788c3c',
        imageUrl: '/projects/quon-milk-tea/sku-02-matcha-latte.webp',
      },
      {
        id: 'sku-03',
        code: 'SKU 03',
        name: 'Matcha Strawberry',
        note: '30% Matcha · 20% Latte · 50% mứt và miếng dâu tây Đà Lạt đỏ tươi.',
        price: '52.000đ',
        kcal: '285 kcal',
        gradient: 'linear-gradient(135deg, #4a232c 0%, #96525c 100%)',
        accentHex: '#96525c',
        imageUrl: '/projects/quon-milk-tea/sku-03-matcha-strawberry.webp',
      },
      {
        id: 'sku-04',
        code: 'SKU 04',
        name: 'Matcha Chocolate',
        note: '30% Matcha · 20% Latte · 50% cacao ganache Bến Tre sánh đậm.',
        price: '52.000đ',
        kcal: '320 kcal',
        gradient: 'linear-gradient(135deg, #332119 0%, #7a523b 100%)',
        accentHex: '#7a523b',
        imageUrl: '/projects/quon-milk-tea/sku-04-matcha-chocolate.webp',
      },
      {
        id: 'sku-05',
        code: 'SKU 05',
        name: 'Matcha Mango',
        note: '30% Matcha · 20% Latte · 50% xoài cát chín vàng hổ phách.',
        price: '52.000đ',
        kcal: '290 kcal',
        gradient: 'linear-gradient(135deg, #4c3a16 0%, #a67e2e 100%)',
        accentHex: '#a67e2e',
        imageUrl: '/projects/quon-milk-tea/sku-05-matcha-mango.webp',
      },
      {
        id: 'sku-06',
        code: 'SKU 06',
        name: 'Matcha Taro',
        note: '30% Matcha · 20% Latte · 50% khoai môn tím ube bùi béo tự nhiên.',
        price: '54.000đ',
        kcal: '330 kcal',
        gradient: 'linear-gradient(135deg, #3a2a47 0%, #7e6296 100%)',
        accentHex: '#7e6296',
        imageUrl: '/projects/quon-milk-tea/sku-06-matcha-taro.webp',
      },
      {
        id: 'sku-07',
        code: 'SKU 07',
        name: 'Matcha Blueberry',
        note: '30% Matcha · 20% Latte · 50% việt quất tím nghiền nguyên quả.',
        price: '54.000đ',
        kcal: '280 kcal',
        gradient: 'linear-gradient(135deg, #232945 0%, #526196 100%)',
        accentHex: '#526196',
        imageUrl: '/projects/quon-milk-tea/sku-07-matcha-blueberry.webp',
      },
    ],
    gallery: [
      { url: '/projects/quon-milk-tea/01-hero-stack-matcha.webp', caption: 'Cụm ly Hero kết cấu tầng trà sữa Matcha dưới nắng sớm.', layout: 'pair' },
      { url: '/projects/quon-milk-tea/02-product-sheet-6-angles.webp', caption: 'Bản vẽ sản xuất 6 góc nhìn ly PET 500ml và tem nhiệt mặt lưng.', layout: 'pair' },
      { url: '/projects/quon-milk-tea/10-hero-trio-16x9.webp', caption: 'Banner chiến dịch 16:9 bộ ba hương vị chủ lực.', layout: 'wide' },
      { url: '/projects/quon-milk-tea/11-macro-screenprint-condensation-4x5.webp', caption: 'Macro lớp mực in lụa kem sữa ấm cùng sương lạnh đọng trên thành ly.', layout: 'pair' },
      { url: '/projects/quon-milk-tea/12-carrier-box-2cup-4x5.webp', caption: 'Khay hộp xách mang đi 2 ly tối ưu cho đơn giao hàng TMĐT.', layout: 'pair' },
      { url: '/projects/quon-milk-tea/13-lifestyle-saigon-chill-4x5.webp', caption: 'Ảnh đời sống khóa màu trang phục linen kem & đạo cụ gỗ ấm tại Sài Gòn.', layout: 'pair' },
      { url: '/projects/quon-milk-tea/14-kv-poster-matcha-pour-3x4.webp', caption: 'Poster Key Visual rót dòng matcha hòa vân sữa tươi.', layout: 'pair' },
      { url: '/projects/quon-milk-tea/17-kv-milker-peeking-3x4.webp', caption: 'Poster đặc biệt có bé mèo Milker ló mặt tò mò bên ly QUỠN.', layout: 'wide' },
    ],
  },
  {
    id: 's3',
    shopOrder: '03',
    slug: 'cu-meo-coldbrew',
    shopName: 'Tiệm Cà Phê CÚ MÈO',
    shopBadge: 'Exploded View 5 lớp',
    shopArt: '/art/shop-03-cumeo.webp',
    shopAccent: '#8a4c2a',
    title: 'CÚ MÈO · Cold Brew Packaging & D2C System',
    shortTitle: 'CÚ MÈO',
    tagline:
      'Chai thủy tinh 500ml ủ lạnh 18 giờ, minh họa mực Wacom, sân khấu giải phẫu Exploded View 5 tầng và trọn bộ kênh D2C & POD.',
    category: 'Packaging & Print',
    year: '2026',
    client: 'Concept độc bản · CÚ MÈO Sài Gòn',
    role: 'Packaging, Wacom Illustration & D2C Visual Designer',
    scope: 'Chai 500ml 3 vị · Exploded View 16:9 · Shopee Mall, Email, Ads & POD 45 LPI',
    tools: ['Wacom Tablet', 'Photoshop', 'Illustrator', 'Google Flow', '300 DPI / 45 LPI'],
    coverImage: '/projects/cu-meo-coldbrew/cover.webp',
    shelfThumb: '/projects/thumbs/thumb-03.webp',
    bookCover: '/projects/books/book-03.webp',
    spineColor: '#8b4e2b',
    spineText: '#fdf6eb',
    story:
      'Xây dựng trọn hệ sinh thái cho thương hiệu cà phê ủ lạnh 18 giờ dành cho dân chạy deadline Sài Gòn. Từ phác thảo chì san hô trên bảng Wacom cho 3 vị (Cam Sả, Cascara Bụp Giấm, Đen Đá 18H), hộp quà 30 ly, màn trình diễn Exploded View tương tác đến 5 màn hình bán hàng D2C và áo thun POD tách tram 45 LPI.',
    constraints: [
      'Giữ trọn chất vẽ tay Wacom qua nét mèo tuxedo phán xét và khuôn nhãn bế tai mèo trên giấy cotton 120gsm.',
      'Khóa đồng nhất bảng thông số 3x (18 / 22 / 10 kcal, 0g đường, tỷ lệ pha 1:3) xuyên suốt chai, hộp và Spec Sheet.',
      'Bảo đảm ảnh chiến dịch thuần dòng cà phê lọc mịn không sữa và đủ cả 3 chai nguyên vẹn trên banner Shopee Mall.',
    ],
    aiVsHuman: {
      aiAssisted:
        'Dựng bối cảnh studio giọt lạnh, ảnh tia cà phê splash và nền 2 lớp Exploded View / Product Anatomy.',
      humanCraft:
        'Vẽ tay Wacom toàn bộ linh vật 3 vị, dàn hệ chế bản 3x, lập trình sân khấu vector SVG 5 nhịp tương tác, thiết kế 5 màn hình D2C và tách tram in DTG 45 LPI.',
    },
    highlights: [
      'Sân khấu Exploded View 5 tầng và mặt cắt Product Anatomy tương tác có thanh tua thời gian',
      'Trọn bộ 5 màn hình thực chiến: Shopee Mall, Email 600px/320px, Facebook Ads, IG Carousel, TikTok Shop',
      'Tài liệu chế bản 3x và tờ tách kênh in DTG 45 LPI giảm 99% lỗi đặt tên file qua ExtendScript',
    ],
    anatomyMotion: {
      exploded: {
        label: 'Exploded View',
        imageUrl: '/projects/cu-meo-coldbrew/exploded-view.webp',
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
        imageUrl: '/projects/cu-meo-coldbrew/product-anatomy.webp',
        imageAlt: 'Ảnh mặt cắt kỹ thuật Product Anatomy chai CÚ MÈO 500 ml lọc mịn 18 giờ',
        callouts: [
          { id: 'wax', side: 'left', topPct: 12, ax: 604, ay: 108, ex: 430, lx: 336, title: '01 · Sáp Niêm Phong San Hô', spec: 'Burnt Coral Wax · Bảo Toàn Hương Khí' },
          { id: 'cotton', side: 'left', topPct: 44, ax: 554, ay: 372, ex: 420, lx: 336, title: '02 · Nhãn Cotton 120gsm & Mực Wacom', spec: 'Cắt Bế Tai Mèo · Bền Ẩm 2–6°C' },
          { id: 'neck', side: 'right', topPct: 13, ax: 682, ay: 108, ex: 825, lx: 944, title: '03 · Nắp Ren Kín & Vách Kính 3.5mm', spec: 'Ron Kín Khí Cold-Chain · Chặn Oxy Hóa' },
          { id: 'core', side: 'right', topPct: 48, ax: 714, ay: 418, ex: 835, lx: 944, title: '04 · Lõi Cốt Ủ Lạnh 18H Lọc Mịn', spec: 'Thuần Cà Phê Hổ Phách · Không Cặn' },
          { id: 'punt', side: 'right', topPct: 79, ax: 726, ay: 628, ex: 835, lx: 944, title: '05 · Đáy Thủy Tinh Đúc Dày', spec: 'Tán Sáng Đẹp · Bền Vận Chuyển 2H' },
        ],
      },
    },
    gallery: [
      { url: '/projects/cu-meo-coldbrew/backlit-den-da.webp', caption: 'Chai Đen Đá 18H chiếu sáng xuyên lưng nổi bật sắc hổ phách và sáp san hô.', layout: 'pair' },
      { url: '/projects/cu-meo-coldbrew/window-trio-40deg.webp', caption: 'Bộ 3 chai apothecary 500ml bên cửa sổ nắng sớm cùng sổ phác thảo Wacom.', layout: 'pair' },
      { url: '/projects/cu-meo-coldbrew/sku-cam-sa.webp', caption: 'SKU 01 Cam Sả Ủ Lạnh với hiệu ứng khúc xạ ánh sáng qua ly đá.', layout: 'pair' },
      { url: '/projects/cu-meo-coldbrew/sku-cascara.webp', caption: 'SKU 02 Cascara Bụp Giấm rót dòng cốt hồng ngọc hòa cùng tonic.', layout: 'pair' },
      { url: '/projects/cu-meo-coldbrew/box-sheet.webp', caption: 'Hộp quà xách tay 3 chai (30 ly) bằng carton kraft in 1 màu mực đen.', layout: 'wide' },
      { url: '/projects/cu-meo-coldbrew/shopee-storefront.webp', caption: 'Giao diện gian hàng Shopee Mall CÚ MÈO Official đủ 3 chai nguyên vẹn.', layout: 'wide' },
      { url: '/projects/cu-meo-coldbrew/email-campaign.webp', caption: 'Email Marketing đồng bộ Desktop 600px và iOS Mail 320px.', layout: 'wide' },
      { url: '/projects/cu-meo-coldbrew/fb-ads-sponsored.webp', caption: 'Màn hình Facebook Ads 4:5 tối ưu điểm dừng đọc trong 2 giây.', layout: 'pair' },
      { url: '/projects/cu-meo-coldbrew/ig-carousel-feed.webp', caption: 'Instagram Carousel hướng dẫn công thức pha 1:3 với nước lạnh.', layout: 'pair' },
      { url: '/projects/cu-meo-coldbrew/tiktok-shop-9x16.webp', caption: 'Màn hình TikTok Shop 9:16 chừa sạch vùng neo giỏ hàng.', layout: 'pair' },
      { url: '/projects/cu-meo-coldbrew/wacom-sketch-to-ink.webp', caption: 'Quy trình vẽ tay Wacom từ 3 bản phác chì san hô tới nét mực hoàn chỉnh.', layout: 'wide' },
      { url: '/projects/cu-meo-coldbrew/back-of-pack.webp', caption: 'Mặt sau nhãn chai dựng chuẩn 3x với mã vạch EAN-13, QR và ký hiệu GL 70.', layout: 'pair' },
      { url: '/projects/cu-meo-coldbrew/macro-craft.webp', caption: 'Macro thớ giấy cotton 120gsm, ép kim chữ CÚ MÈO và sáp san hô.', layout: 'pair' },
      { url: '/projects/cu-meo-coldbrew/merch-tote-glass.webp', caption: 'Bộ POD Merch gồm túi Tote canvas 14oz và ly thủy tinh chia vạch 1:3.', layout: 'pair' },
      { url: '/projects/cu-meo-coldbrew/merch-tee.webp', caption: 'Áo thun Oversized 260gsm in lưng nét mực Wacom cho dân chạy deadline.', layout: 'pair' },
      { url: '/projects/cu-meo-coldbrew/halftone-dtg-qc.webp', caption: 'Tờ tách kênh DTG 300 DPI ở 45 LPI và quy chuẩn đặt tên file ExtendScript.', layout: 'wide' },
    ],
  },
  {
    id: 's4',
    shopOrder: '04',
    slug: 'hoi-hand-care',
    shopName: 'Tiệm Hương & Quà HỒI',
    shopBadge: '6 Tầng Hương Luxury',
    shopArt: '/art/shop-04-hoi.webp',
    shopAccent: '#b87654',
    title: 'HỒI · Perfume Hand Cream & Bộ Quà 6 Mùi',
    shortTitle: 'HỒI Hand Care',
    tagline:
      'Kem dưỡng tay hương nước hoa 50ml thấm ráo trong 15 giây cho dân vẽ Wacom & văn phòng, hộp quà 3 tuýp phủ sơn lì dập nổi 3D.',
    category: 'Packaging & Print',
    year: '2026',
    client: 'Concept độc bản · HỒI Fragrance',
    role: 'Luxury Packaging & Editorial Campaign Designer',
    scope: 'Wordmark Serif HỒI · 6 Mùi Hương · Hộp Quà Signature · TikTok & Reels 9:16',
    tools: ['Illustrator', 'Photoshop', 'Wacom Tablet', 'Google Flow'],
    coverImage: '/projects/hoi-hand-care/00-master-product.webp',
    shelfThumb: '/projects/thumbs/thumb-04.webp',
    bookCover: '/projects/books/book-04.webp',
    spineColor: '#c38c76',
    spineText: '#fdf6ee',
    story:
      'Từ nỗi ngại thoa kem dưỡng tay bị nhờn dính bút Wacom và bàn phím, mình thiết kế thương hiệu HỒI với wordmark serif sắc sảo, thân tuýp 50ml phủ sơn lì tràn kín kèm chữ dập nổi 3D không mực và 6 bức minh họa thực vật vẽ tay tương ứng 6 tầng hương nước hoa.',
    constraints: [
      'Thân tuýp phủ sơn lì và họa tiết Wacom tràn kín 100% từ vai tuýp tới mép đáy, không lộ vỏ nhôm bạc.',
      'Ánh sáng studio đánh xiên 30 độ làm nổi rõ chi tiết chữ dập nổi không mực trên thân tuýp.',
      'Chừa đúng vùng an toàn trên 18% và dưới 24% cho 2 ảnh dọc 9:16 TikTok Shop / IG Reels.',
    ],
    aiVsHuman: {
      aiAssisted:
        'Thử nghiệm ánh sáng xiên 30 độ trên phông giấy bông #F6F1E7, chất kem ráo mịn và bối cảnh bàn phím gõ không vết dầu.',
      humanCraft:
        'Thiết kế wordmark serif HỒI, vẽ tay 6 minh họa thảo mộc Wacom, phân tách 3 tầng hương cho 6 mùi, dàn mặt sau Back-of-Pack và định hướng 15 slide showcase.',
    },
    highlights: [
      'Bộ sưu tập 6 mùi hương nước hoa 3 tầng (Sương Bông, Trăng Cam, Trầm Mộc, Nhài Đêm, Hồng Phấn, Đào Hoa)',
      'Kỹ thuật dập nổi 3D không mực và hộp quà Signature 3x50ml kèm phụ kiện cuộn tuýp',
      'Chuỗi ảnh quảng cáo Meta Ads 1:1 và bìa video dọc 9:16 TikTok Unboxing / Test bàn phím',
    ],
    gallery: [
      { url: '/projects/hoi-hand-care/00-master-product.webp', caption: 'Hộp quà Signature HỒI và 3 tuýp 50ml phủ sơn lì in tràn dập nổi.', layout: 'wide' },
      { url: '/projects/hoi-hand-care/01-wacom-process.webp', caption: 'Sổ tay quy trình, phác thảo wordmark serif HỒI và nét thảo mộc Wacom.', layout: 'pair' },
      { url: '/projects/hoi-hand-care/02-macro-emboss.webp', caption: 'Cận cảnh macro chữ dập nổi 3D không mực trên thân tuýp dưới nắng xiên.', layout: 'pair' },
      { url: '/projects/hoi-hand-care/03-six-scent-lineup.webp', caption: 'Đội hình 6 tuýp phủ màu lì đại diện cho 6 tầng hương nước hoa.', layout: 'wide' },
      { url: '/projects/hoi-hand-care/04-back-of-pack.webp', caption: 'Mặt sau bao bì đầy đủ tầng hương, thành phần Hyaluronic Acid và quy cách chế bản.', layout: 'pair' },
      { url: '/projects/hoi-hand-care/05-cream-keyboard.webp', caption: 'Test thoa kem và gõ bàn phím ngay sau 15 giây không để lại vệt dầu.', layout: 'pair' },
      { url: '/projects/hoi-hand-care/06-gift-unboxing.webp', caption: 'Trải nghiệm mở hộp D2C bọc giấy nến niêm phong tem HỒI.', layout: 'pair' },
      { url: '/projects/hoi-hand-care/07-ad-suong-bong.webp', caption: 'Key Visual Ad 01 cho mùi Sương Bông trên góc bàn sáng.', layout: 'pair' },
      { url: '/projects/hoi-hand-care/08-ad-trang-cam-tram-moc.webp', caption: 'Tĩnh vật studio cặp đôi mùi Trăng Cam và Trầm Mộc.', layout: 'pair' },
      { url: '/projects/hoi-hand-care/09-ad-luxury-gift.webp', caption: 'Hộp quà thắt ruy-băng linen cho các dịp lễ 8/3 và quà doanh nghiệp.', layout: 'pair' },
      { url: '/projects/hoi-hand-care/10-tiktok-unboxing-9x16.webp', caption: 'Bìa dọc 9:16 TikTok Shop Unboxing giữ sạch vùng chữ và giỏ hàng.', layout: 'pair' },
      { url: '/projects/hoi-hand-care/11-reels-keyboard-9x16.webp', caption: 'Bìa dọc 9:16 Instagram Reels test chạm bàn phím không nhờn.', layout: 'pair' },
    ],
  },
  {
    id: 's5',
    shopOrder: '05',
    slug: 'miu-miu-milker',
    shopName: 'Tiệm Thú Cưng Miu Miu',
    shopBadge: '10 Khung Kể Chuyện',
    shopArt: '/art/shop-05-miumiu.webp',
    shopAccent: '#467c84',
    title: 'Miu Miu × Milker · Packaging & Studio Ads',
    shortTitle: 'Miu Miu',
    tagline:
      'Bao bì túi giấy kraft mờ kiểu boutique và chuỗi 10 ảnh quảng cáo conceptual lấy cảm hứng từ bé mèo bò sữa Milker thật.',
    category: 'Packaging & Print',
    year: '2026',
    client: 'Concept độc bản · Muse: Milker',
    role: 'Art Direction, Packaging & Ad Visual Designer',
    scope: 'Bao bì túi kraft mờ · 10 Ảnh chiến dịch Studio · Social Mockups',
    tools: ['Photoshop', 'Illustrator', 'Google Flow', 'Editorial Layout'],
    coverImage: '/projects/miu-miu-milker/cover.webp',
    shelfThumb: '/projects/thumbs/thumb-05.webp',
    bookCover: '/projects/books/book-05.webp',
    spineColor: '#366f78',
    spineText: '#f7f3ea',
    story:
      'Lấy cảm hứng từ "giám đốc nếm thử" khó tính ở nhà là bé mèo bò sữa Milker, mình xây dựng nhận diện bao bì giấy kraft mờ tối giản kiểu boutique kết hợp 10 khung hình quảng cáo giàu chất kể chuyện trên phông xanh teal đồng nhất.',
    constraints: [
      'Giữ đồng nhất khuôn mặt và đốm lông đặc trưng của bé mèo thật xuyên suốt 10 bối cảnh.',
      'Tách khỏi lối mòn bao bì thức ăn thú cưng nhiều màu chói, giữ tinh thần tối giản sạch sẽ.',
      'Tối ưu khung ảnh vuông 1:1 và dọc 9:16 cho feed Instagram, Facebook và TikTok.',
    ],
    aiVsHuman: {
      aiAssisted:
        'Tạo 10 bối cảnh chụp studio ống kính 50mm đến 100mm giữ nhất quán diện mạo bé Milker và dáng túi kem sữa.',
      humanCraft:
        'Định hướng concept, mạch kể 4 hồi, thiết kế bao bì cùng hệ màu 60/30/10 (Teal, Kem sữa, Đen than, Hồng mũi mèo) và viết copy dàn trang.',
    },
    highlights: [
      'Nhận diện bao bì túi kraft mờ sạch mắt, nổi bật trên kệ lẫn trên feed quảng cáo',
      'Chuỗi 10 ảnh conceptual giàu cảm xúc từ hài hước đến chất thơ trên phông studio',
      'Bộ ứng dụng đa kênh Social Feed đồng nhất giọng điệu',
    ],
    gallery: [
      { url: '/projects/miu-miu-milker/master-pouch.webp', caption: 'Bao bì túi giấy kraft mờ Miu Miu × Milker nổi bật trên feed.', layout: 'pair' },
      { url: '/projects/miu-miu-milker/kibble-silhouette.webp', caption: 'Food-styling overhead: hạt thức ăn đổ thành dáng mèo béo.', layout: 'pair' },
      { url: '/projects/miu-miu-milker/sunglasses.webp', caption: 'Khung macro cận mặt Milker đeo kính râm phản chiếu túi kem sữa.', layout: 'pair' },
      { url: '/projects/miu-miu-milker/newspaper.webp', caption: 'Flat-lay tờ báo giấy The Daily Milker kể chuyện chú mèo kén ăn.', layout: 'pair' },
      { url: '/projects/miu-miu-milker/spotlight.webp', caption: 'Cảnh Spotlight bắt khoảnh khắc mèo lén ôm túi lúc nửa đêm.', layout: 'pair' },
      { url: '/projects/miu-miu-milker/shadow-cat.webp', caption: 'Ánh sáng đèn snoot chiếu ngang tạo bóng mèo mập trên phông ấm.', layout: 'pair' },
    ],
  },
  {
    id: 's6',
    shopOrder: '06',
    slug: 'milker-bank-2027',
    shopName: 'Quầy Lịch Milker Bank',
    shopBadge: 'Trạm Gỗ Sồi ESG',
    shopArt: '/art/shop-06-milkerbank.webp',
    shopAccent: '#23395d',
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
    coverImage: '/projects/milker-bank-2027/cover.webp',
    shelfThumb: '/projects/thumbs/thumb-06.webp',
    bookCover: '/projects/books/book-06.webp',
    spineColor: '#22385c',
    spineText: '#f5d999',
    story:
      'Giải quyết 5 nỗi đau quen thuộc của lịch tặng doanh nghiệp (chiếm chỗ, khó ghi chú, logo quá phô, bỏ đi sau Tết) bằng trạm gỗ sồi FSC 3 khu vực: lót ly vải chống thấm, lịch 2 mặt 300gsm kèm thẻ trạng thái và đế tựa sạc không dây, sang năm thứ hai chỉ cần thay xấp thẻ giấy.',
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
    gallery: [
      { url: '/projects/milker-bank-2027/production-sheet.webp', caption: 'Bản vẽ sản xuất 6 góc nhìn trạm gỗ sồi 3 khu vực kèm cổng USB-C.', layout: 'wide' },
      { url: '/projects/milker-bank-2027/macro-craft.webp', caption: 'Macro vân gỗ sồi FSC, vải chống thấm Deep Navy và giấy cotton 300gsm.', layout: 'pair' },
      { url: '/projects/milker-bank-2027/desk-setup.webp', caption: 'Ứng dụng thực tế tại bàn làm việc tích hợp sạc không dây Qi 15W.', layout: 'pair' },
      { url: '/projects/milker-bank-2027/weekly-notes.webp', caption: 'Mặt sau 13 thẻ lịch là lưới Weekly Priority & Notes bám mực bút bi.', layout: 'pair' },
      { url: '/projects/milker-bank-2027/status-tab.webp', caption: 'Thẻ Trạng Thái Lật Deep Navy cài sau xấp lịch báo đang họp hoặc tập trung.', layout: 'pair' },
      { url: '/projects/milker-bank-2027/gift-box.webp', caption: 'Hộp quà cứng Deep Navy ép kim đồng nhám kèm bộ bao lì xì đồng bộ.', layout: 'pair' },
      { url: '/projects/milker-bank-2027/esg-refill.webp', caption: 'Mô hình Refillable chuẩn ESG giữ nguyên đế gỗ sang năm thứ hai.', layout: 'pair' },
    ],
  },
  {
    id: 's7',
    shopOrder: '07',
    slug: 'vani-lixi-2027',
    shopName: 'Quầy Lì Xì Tết 2027',
    shopBadge: '20 Mẫu Doodle & Bé Dê',
    shopArt: '/art/shop-07-lixi.webp',
    shopAccent: '#c92a2a',
    title: 'Vani Tết 2027 · Bộ 20 Bao Lì Xì Mascot Doodle',
    shortTitle: 'Lì Xì Tết 2027',
    tagline:
      'Phiên bản vẽ tay nét mộc "Hapi Hapi" Bé Dê Đinh Mùi 2027: logo biến tấu L2, 20 mẫu lì xì (VN01-VN10 & GZ01-GZ10) và 6 mặt sau theo 3 nhóm màu.',
    category: 'Mascot & Seasonal',
    year: '2026',
    client: 'Dự án nội bộ · Vani Ecommerce',
    role: 'Character, Hand-lettering & Print Production Designer',
    scope: 'Logo Doodle L2 · 20 Mẫu 960x1920px (8x16cm) · 6 Mặt Sau Cá Nhân Hóa',
    tools: ['Hand-drawn Doodle', 'Photoshop', 'Illustrator', 'CMYK 304.8 DPI'],
    ndaNote: undefined,
    coverImage: '/projects/vani-lixi-2027/poster-option-a-vani-mixed.webp',
    shelfThumb: '/projects/thumbs/thumb-07.webp',
    bookCover: '/projects/books/book-07.webp',
    spineColor: '#b9362e',
    spineText: '#fff3d8',
    story:
      'Nâng cấp trọn bộ 20 bao lì xì Tết Đinh Mùi 2027 cho đội ngũ Vani Ecommerce sang phong cách Hand-drawn Mascot Doodle ("Hapi Hapi") lấy cảm hứng từ chú Dê nhỏ nét cọ sần nâu đen ấm (#2E241F). Dự án gồm logo biến tấu Hướng L2 (bé Dê ôm chữ V vàng-san hô), Bộ A Vani Công Sở (VN01-VN10), Bộ B Gen Z Meme (GZ01-GZ10) và 6 mẫu mặt sau Phiếu Duyệt Lộc / Bảo Hành Tình Đồng Nghiệp chia theo 3 nhóm màu Đỏ San Hô, Vàng Kem, Xanh Trời.',
    constraints: [
      'Khóa nét viền cọ sần nâu đen ấm (#2E241F) và tỉ lệ chibi mũm mĩm đồng nhất giữa logo L2, bé Dê và cả 20 cảnh minh họa.',
      'Giữ thoáng 40-42% phía trên mỗi khung 960x1920px (tỉ lệ 1:2, 8x16cm @ 304.8 DPI) cho chữ viết tay cọ tròn dễ đọc.',
      'Bỏ ký hiệu T1 cũ trên ngực bé Dê, thay bằng tim/logo Vani mini; xuất 6 mặt sau có ô checkbox tick tay và ô dán mã QR.',
    ],
    aiVsHuman: {
      aiAssisted:
        'Dựng nháp 20 bối cảnh minh họa Mascot Doodle theo bảng màu Tết Đinh Mùi 2027, sau đó loại bỏ các bản lỗi AI slop.',
      humanCraft:
        'Thiết kế lại logo biến tấu Hướng L2 (gắn mascot Bé Dê), viết 20 câu meme thuần Việt, dàn chữ viết tay đồng điệu nét vẽ, dựng hệ 6 mặt sau 3 nhóm màu và chuẩn hóa chế bản in CMYK trên giấy Couche Matt / Mỹ thuật 160gsm.',
    },
    highlights: [
      'Bộ nhận diện Tết hoàn chỉnh: Logo biến tấu VANI ECOM Doodle L2 và linh vật Bé Dê Đinh Mùi sạch nền',
      '20 mẫu bao lì xì vẽ tay nét mộc chia 2 bộ: Vani Công Sở (VN01-VN10) và Gen Z Meme (GZ01-GZ10)',
      '6 mặt sau cá nhân hóa (Đỏ San Hô, Vàng Kem, Xanh Trời) có ô checkbox tick tay và vùng dán QR',
    ],
    lixiShowcase: {
      posterA: '/projects/vani-lixi-2027/poster-option-a-vani-mixed.webp',
      posterB: '/projects/vani-lixi-2027/poster-option-b-genz-meme.webp',
      posterBack: '/projects/vani-lixi-2027/poster-back-personalization.webp',
      vnSet: [
        { code: 'VN01', title: 'Tết Đến Rồi · Tạm Biệt Deadline', subtitle: 'Hôm nay chỉ nhận lì xì', imageUrl: '/projects/vani-lixi-2027/VN01.webp' },
        { code: 'VN02', title: 'Nổ Đơn Rần Rần · Thưởng Đầy Túi', subtitle: 'Team Vani bán gì thắng nấy', imageUrl: '/projects/vani-lixi-2027/VN02.webp' },
        { code: 'VN03', title: 'Duyệt Một Phát · Ăn Ngay Không Fix', subtitle: 'Hết cảnh chỉnh nhẹ xíu em ơi', imageUrl: '/projects/vani-lixi-2027/VN03.webp' },
        { code: 'VN04', title: 'Trà Sữa Full Topping · Lương Full Ví', subtitle: 'Chiều nào cũng có kèo', imageUrl: '/projects/vani-lixi-2027/VN04.webp' },
        { code: 'VN05', title: 'Sếp Phát Lộc · Cả Team Hết Sầu', subtitle: 'Năm Đinh Mùi ví dày gấp đôi', imageUrl: '/projects/vani-lixi-2027/VN05.webp' },
        { code: 'VN06', title: 'Đưa Tay Đây Nào · Lì Xì Đi Bạn', subtitle: 'Cứ có lộc là thân', imageUrl: '/projects/vani-lixi-2027/VN06.webp' },
        { code: 'VN07', title: 'Làm Hết Sức · Quẩy Hết Mình', subtitle: 'Deadline dí không kịp tốc độ chơi', imageUrl: '/projects/vani-lixi-2027/VN07.webp' },
        { code: 'VN08', title: 'KPI Xanh Rờn · Cả Năm Chill Phết', subtitle: 'Cứ cười là có lộc', imageUrl: '/projects/vani-lixi-2027/VN08.webp' },
        { code: 'VN09', title: 'Hội Đồng Nghiệp · Cùng Giàu Ú Ụ', subtitle: 'Chung mái nhà bứt phá', imageUrl: '/projects/vani-lixi-2027/VN09.webp' },
        { code: 'VN10', title: 'Xuân Vani 2027 · Đủ Đầy Hạnh Phúc', subtitle: 'Bình an · Đột phá · Đồng lòng', imageUrl: '/projects/vani-lixi-2027/VN10.webp' },
      ],
      gzSet: [
        { code: 'GZ01', title: 'Xin Vía Thoát Ế · 2027 Có Bồ', subtitle: 'Năng lượng gặp chân ái', imageUrl: '/projects/vani-lixi-2027/GZ01.webp' },
        { code: 'GZ02', title: 'Lì Xì Mã QR · Ting Ting Là Thân', subtitle: 'Tiền mặt hay CK nhận hết', imageUrl: '/projects/vani-lixi-2027/GZ02.webp' },
        { code: 'GZ03', title: 'Bánh Chưng Bất Tử · Không Quạo', subtitle: 'Qua Tết giảm cân sau', imageUrl: '/projects/vani-lixi-2027/GZ03.webp' },
        { code: 'GZ04', title: 'Sáng Cà Phê Muối · Chiều Trà Sữa', subtitle: 'Động lực đi làm mỗi ngày', imageUrl: '/projects/vani-lixi-2027/GZ04.webp' },
        { code: 'GZ05', title: 'Không Hỏi Lương · Không Hỏi Bồ', subtitle: 'Hỏi STK trả lời trong một nốt', imageUrl: '/projects/vani-lixi-2027/GZ05.webp' },
        { code: 'GZ06', title: 'Giả Vờ Bận Rộn · Chờ Nghỉ Tết', subtitle: 'Tâm hồn đã về quê ăn Tết', imageUrl: '/projects/vani-lixi-2027/GZ06.webp' },
        { code: 'GZ07', title: 'Xin Vía Giàu Sang · Đột Xuất', subtitle: 'Mở mắt ra là thấy tiền', imageUrl: '/projects/vani-lixi-2027/GZ07.webp' },
        { code: 'GZ08', title: 'Ngủ Bù Mùa Tết · Full Pin 100%', subtitle: 'Không ai dí deadline', imageUrl: '/projects/vani-lixi-2027/GZ08.webp' },
        { code: 'GZ09', title: 'Tình Đồng Nghiệp · Không Đổi Tỷ Giá', subtitle: 'Cùng tám chuyện, cùng giàu', imageUrl: '/projects/vani-lixi-2027/GZ09.webp' },
        { code: 'GZ10', title: 'Tết Đinh Mùi · Nghỉ Phép Duyệt Liền', subtitle: 'Tiền đầy túi · Tình đầy tim', imageUrl: '/projects/vani-lixi-2027/GZ10.webp' },
      ],
    },
    gallery: [
      { url: '/projects/vani-lixi-2027/logo-doodle-l2.webp', caption: 'Logo biến tấu VANI ECOM Hướng L2 phong cách vẽ tay nét mộc gắn mascot Bé Dê.', layout: 'pair' },
      { url: '/projects/vani-lixi-2027/mascot-de-vani.webp', caption: 'Linh vật Bé Dê Đinh Mùi 2027 "Hapi Hapi" chuẩn nét cọ nâu đen ấm (#2E241F).', layout: 'pair' },
      { url: '/projects/vani-lixi-2027/poster-option-a-vani-mixed.webp', caption: 'Poster tổng hợp Bộ A: Vani Công Sở Doodle (VN01-VN10).', layout: 'pair' },
      { url: '/projects/vani-lixi-2027/poster-option-b-genz-meme.webp', caption: 'Poster tổng hợp Bộ B: 100% Gen Z Meme Doodle (GZ01-GZ10).', layout: 'pair' },
      { url: '/projects/vani-lixi-2027/poster-back-personalization.webp', caption: 'Hệ 6 mặt sau cá nhân hóa theo 3 nhóm màu (Đỏ San Hô, Vàng Kem, Xanh Trời) có ô tick tay & dán QR.', layout: 'wide' },
    ],
  },
  {
    id: 's8',
    shopOrder: '08',
    slug: 'korean-performance-ads',
    shopName: 'Trạm Billboard Hàn Quốc',
    shopBadge: '11 Size Naver & Kakao',
    shopArt: '/art/shop-08-krads.webp',
    shopAccent: '#334155',
    title: 'Korean Performance Ads System',
    shortTitle: 'Korean Ads',
    tagline:
      'Chuyển thể một chiến dịch sang 11 kích thước chuẩn Meta, Google, Naver, Kakao và dựng mới Finance Key Visual 1200x1200.',
    category: 'E-commerce & Ads',
    year: '2026',
    client: '2 Thương hiệu Hàn Quốc (NDA)',
    role: 'Performance Ads Creative Designer',
    scope: '15 File bàn giao · 11 Size Guide · Finance KV 1200x1200',
    tools: ['Adobe Photoshop', 'Size Guide System', 'Hangul Typography', 'Rembg & Outpaint'],
    ndaNote: 'Tên thương hiệu, logo và mã sản phẩm đã được ẩn danh theo thỏa thuận NDA.',
    coverImage: '/projects/korean-performance-ads/cover.webp',
    shelfThumb: '/projects/thumbs/thumb-08.webp',
    bookCover: '/projects/books/book-08.webp',
    spineColor: '#3a4254',
    spineText: '#f7f2e8',
    story:
      'Dự án thiết kế remote cho hai thương hiệu tại Hàn Quốc (thời trang thể thao và tài chính). Từ một bản master 1440x1800, mình chuyển thể trọn vẹn 11 khung hình trải dài từ Meta, Google Display đến các tỷ lệ đặc thù siêu nhỏ của Naver và Kakao, đồng thời dựng mới một Key Visual tài chính tuân thủ chặt quy tắc pháp lý.',
    constraints: [
      'Tuyệt đối không dùng AI vẽ lại người mẫu hay làm biến dạng chất liệu vải sản phẩm thật.',
      'Lược bỏ toàn bộ chữ thừa ở 3 khung mini Naver/Kakao để mắt bắt thông điệp trong 1 giây.',
      'Dùng bộ font Hangul bản quyền thương mại, giữ lề an toàn 72px và 2 dòng chú thích pháp lý bắt buộc.',
    ],
    aiVsHuman: {
      aiAssisted:
        'Chỉ dùng AI đúng 3 chỗ có kiểm soát: tách nền cho 2 banner mini, tạo cụm đồng xu Won 3D và mở rộng nền tuyết cho bản Proposal 9:16.',
      humanCraft:
        'Giữ nguyên 100% người mẫu và ảnh sản phẩm gốc, dàn lại bố cục từng tỷ lệ theo Size Guide, kiểm tra từng ký tự Hangul, phân lớp PSD sạch và chủ động đề xuất bản 9:16.',
    },
    highlights: [
      '15 file bàn giao đầy đủ JPG, PSD phân lớp sạch và Production Note',
      'Xử lý chuẩn xác các tỷ lệ khó trên Naver GFA, Smart Channel và Kakao Bizboard',
      'Finance KV 1200x1200 đạt nhịp đọc 2 giây trên di động với vùng an toàn 72px',
    ],
    gallery: [
      { url: '/projects/korean-performance-ads/multiformat.webp', caption: 'Chuyển thể từ bản gốc 1440x1800 sang đầy đủ Meta, Google, Naver và Kakao.', layout: 'wide' },
      { url: '/projects/korean-performance-ads/extreme-ratios.webp', caption: 'Xử lý 3 khung mini siêu nhỏ và bản Proposal 9:16 làm thêm ngoài đề bài.', layout: 'wide' },
      { url: '/projects/korean-performance-ads/finance-kv.webp', caption: 'Key Visual tài chính 1200x1200 tối ưu nhịp đọc 2 giây với lề an toàn 72px.', layout: 'wide' },
      { url: '/projects/korean-performance-ads/pipeline.webp', caption: 'Quy trình phân tách 100% ảnh sản phẩm thật và 3 điểm dùng AI có kiểm soát.', layout: 'wide' },
    ],
  },
  {
    id: 's9',
    shopOrder: '09',
    slug: 'vanibot-mascot',
    shopName: 'Tiệm Gashapon VaniBot',
    shopBadge: 'Character & Stickers',
    shopArt: '/art/shop-09-vanibot.webp',
    shopAccent: '#e05a47',
    title: 'VaniBot · Brand Mascot System',
    shortTitle: 'VaniBot',
    tagline:
      'Hệ thống linh vật chibi cho đội ngũ sáng tạo: bảng tỷ lệ, turnaround đa góc, biểu cảm LED và bộ sticker nội bộ.',
    category: 'Mascot & Seasonal',
    year: '2026',
    client: 'Dự án cá nhân · Brand Character',
    role: 'Character & Visual System Designer',
    scope: 'Character Sheet · Turnaround · Emotions · Sticker Pack',
    tools: ['Wacom Tablet', 'Adobe Illustrator', 'Photoshop', 'Character System'],
    coverImage: '/projects/vanibot-mascot/cover.webp',
    shelfThumb: '/projects/thumbs/thumb-09.webp',
    bookCover: '/projects/books/book-09.webp',
    spineColor: '#e07a6c',
    spineText: '#fffaf3',
    story:
      'Xây dựng gương mặt đại diện thân thiện cho môi trường thiết kế ứng dụng công nghệ. VaniBot kết hợp dáng tròn mềm kiểu đồ chơi sưu tầm gashapon với màn hình mắt LED biểu cảm linh hoạt, đủ sắc nét ở kích thước sticker nhỏ lẫn ấn phẩm truyền thông.',
    constraints: [
      'Tỷ lệ chibi 2:1 và silhouette gọn để nhận diện rõ ngay cả ở kích thước sticker chat.',
      'Giữ nhất quán bảng màu Coral Red, Warm White và Ink Black qua mọi góc nhìn.',
      'Mở rộng mượt từ character sheet sang biểu cảm, tư thế làm việc và bộ sticker thực tế.',
    ],
    aiVsHuman: {
      aiAssisted:
        'Khám phá nhanh các biến thể chất liệu nhựa mờ và dáng đồ chơi gashapon ở bước phác thảo hướng đi.',
      humanCraft:
        'Thiết lập quy chuẩn nhân vật (tỷ lệ 2:1, antenna coral, khăn quàng, mắt LED), chuẩn hóa góc xoay turnaround và bộ tư thế gắn đạo cụ thiết kế.',
    },
    highlights: [
      'Bộ Character Sheet và Turnaround đa góc nhìn nhất quán từng chi tiết',
      'Hệ thống biểu cảm và tư thế gắn liền với đạo cụ của người làm thiết kế',
      'Bộ Sticker Pack sẵn sàng ứng dụng cho truyền thông nội bộ và mạng xã hội',
    ],
    gallery: [
      { url: '/projects/vanibot-mascot/turnaround.webp', caption: 'Character turnaround đa góc nhìn giữ nhất quán tỷ lệ chibi 2:1.', layout: 'pair' },
      { url: '/projects/vanibot-mascot/stickers.webp', caption: 'Bộ sticker ứng dụng thực tế cho giao tiếp nội bộ và bài viết.', layout: 'pair' },
      { url: '/projects/vanibot-mascot/emotions.webp', caption: 'Hệ thống biểu cảm trên màn hình mặt LED đen bo cong.', layout: 'wide' },
      { url: '/projects/vanibot-mascot/poses.webp', caption: 'Bộ tư thế hành động gắn bút stylus, bảng vẽ, hộp hàng và laptop.', layout: 'wide' },
    ],
  },
];

export const STUDIO_BUILDING = {
  order: '10',
  slug: 'xuong-wacom',
  name: 'Xưởng Wacom Tiểu Ngọc',
  badge: 'About · Kinh nghiệm · Bàn vẽ',
  art: '/art/shop-10-studio.webp',
};
