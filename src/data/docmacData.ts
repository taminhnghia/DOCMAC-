export type Lang = 'vi' | 'en';

export interface SiteSettingsData {
  heroHeadlineEn: string;
  heroHeadlineVi: string;
  heroSublineEn: string;
  heroSublineVi: string;
  manifestoTitleEn: string;
  manifestoTitleVi: string;
  accentCrimson: string;
  contactEmail: string;
  contactPhone: string;
  studioAddressVi: string;
  studioAddressEn: string;
  showNumbersSection: boolean;
  showVirtualGallery: boolean;
  showAiConcierge: boolean;
}

export interface ProjectItem {
  id: string;
  slug: string;
  titleVi: string;
  titleEn: string;
  clientName: string;
  category: string;
  industry: string;
  style: string;
  year: string;
  summaryVi: string;
  summaryEn: string;
  challengeVi: string;
  challengeEn: string;
  conceptVi: string;
  conceptEn: string;
  deliverables: string[];
  palette: string[];
  coverImage: string;
  coverAltVi?: string;
  coverAltEn?: string;
  coverTitle?: string;
  coverCaptionVi?: string;
  coverCaptionEn?: string;
  coverWidth?: number;
  coverHeight?: number;
  galleryImages?: string[];
  thumbImage?: string;
  coverSrcSet?: string;
  sourceUrl?: string;
  isSampleVisual: boolean;
  status: 'published' | 'draft';
  featured: boolean;
  orderIndex: number;
}

export interface ClientLogoItem {
  id: string;
  name: string;
  monogram: string;
  sector: string;
  logoUrl?: string;
  websiteUrl?: string;
  altText: string;
  wordmarkStyle?: 'serif' | 'wide' | 'italic' | 'mono' | 'bold';
  orderIndex: number;
  active: boolean;
}

export interface MediaAssetItem {
  id: string;
  slug: string;
  filename: string;
  url: string;
  altVi: string;
  altEn: string;
  title: string;
  caption?: string;
  width: number;
  height: number;
  sizeKb: number;
  format: string;
  category: 'portfolio' | 'client-logo' | 'journal' | 'art-library';
}

export interface ServiceItem {
  number: string;
  slug: string;
  titleVi: string;
  titleEn: string;
  shortVi: string;
  shortEn: string;
  descriptionVi: string;
  descriptionEn: string;
  deliverablesVi: string[];
  deliverablesEn: string[];
  image: string;
  relatedProjectSlug: string;
}

export interface ArtLibraryEntry {
  id: string;
  slug: string;
  accessionNo: string;
  titleVi: string;
  titleEn: string;
  category: string;
  period: string;
  region: string;
  medium: string;
  descriptionVi: string;
  descriptionEn: string;
  symbolismVi: string;
  symbolismEn: string;
  contemporaryAppVi: string;
  contemporaryAppEn: string;
  palette: string[];
  imageUrl: string;
  copyrightNote: string;
}

export interface JournalArticle {
  id: string;
  slug: string;
  titleVi: string;
  titleEn: string;
  category: string;
  excerptVi: string;
  excerptEn: string;
  bodyVi: string;
  bodyEn: string;
  author: string;
  readTimeMinutes: number;
  dateLabel: string;
  coverImage: string;
  status: 'published' | 'draft';
}

export interface ProcessStep {
  number: string;
  titleEn: string;
  titleVi: string;
  detailVi: string;
  detailEn: string;
  outputVi: string;
  outputEn: string;
}

export const OFFICIAL_LOGO_PATH = '/assets/aistudio/image_c4c3e31e.png';

export const STUDIO_VISUALS = {
  heroAtelier: '/src/assets/images/hero_docmac_atelier_1797051828114.jpg',
  dongHoCraft: '/src/assets/images/heritage_dong_ho_craft_1797051828157.jpg',
  lacquerCeramic: '/src/assets/images/heritage_lacquer_ceramic_1797051829644.jpg',
  packagingStudy: '/src/assets/images/packaging_editorial_study_1797051884593.jpg',
  interiorWabisabi: '/src/assets/images/interior_wabisabi_space_1797051831029.jpg',
  craftSketching: '/src/assets/images/craft_sketching_process_1797051832190.jpg',
};

export const DEFAULT_SITE_SETTINGS: SiteSettingsData = {
  heroHeadlineEn: 'Rooted in Culture. Designed for Tomorrow.',
  heroHeadlineVi: 'Gốc Rễ Văn Hóa. Sáng Tạo Cho Tương Lai.',
  heroSublineEn: 'Art with roots. Design with purpose. Independent Creative Design Studio in Ho Chi Minh City, Vietnam.',
  heroSublineVi: 'Mỹ thuật có cội nguồn. Thiết kế có mục đích. Xưởng sáng tạo độc lập tại TP. Hồ Chí Minh, Việt Nam.',
  manifestoTitleEn: 'Design is more than what we see.',
  manifestoTitleVi: 'Thiết kế không chỉ là những gì chúng ta nhìn thấy.',
  accentCrimson: '#A00000',
  contactEmail: 'info@thietkedocmac.com',
  contactPhone: '0908 942 208 – 0966 667 515',
  studioAddressVi: '35 Lê Văn Huân, Phường Tân Bình, TP. Hồ Chí Minh, Việt Nam',
  studioAddressEn: '35 Le Van Huan, Tan Binh Ward, Ho Chi Minh City, Vietnam',
  showNumbersSection: false, // Hidden by default per Section 12 until official metrics are confirmed in CMS
  showVirtualGallery: true,
  showAiConcierge: true,
};

export const SERVICES_DATA: ServiceItem[] = [
  {
    number: '01',
    slug: 'brand-strategy',
    titleVi: 'Chiến lược Thương hiệu',
    titleEn: 'Brand Strategy',
    shortVi: 'Định vị bản sắc, kiến trúc thương hiệu và câu chuyện cốt lõi bắt nguồn từ văn hóa.',
    shortEn: 'Positioning, brand architecture, and cultural narrative grounded in strategic clarity.',
    descriptionVi:
      'Mỗi thương hiệu bền vững đều khởi đầu bằng một lập trường rõ ràng. Độc Mác đồng hành cùng doanh nghiệp nghiên cứu thị trường, khai mở cội nguồn văn hóa và thiết lập hệ giá trị khác biệt để định hướng mọi quyết định sáng tạo.',
    descriptionEn:
      'Every enduring brand begins with a clear point of view. DOCMAC partners with founders to research market tensions, uncover cultural roots, and define positioning that guides every design expression.',
    deliverablesVi: ['Nghiên cứu & Khám phá thương hiệu', 'Định vị & Kiến trúc thương hiệu', 'Tuyên ngôn & Giọng nói thương hiệu', 'Định hướng sáng tạo tổng thể'],
    deliverablesEn: ['Brand Discovery & Cultural Audit', 'Positioning & Brand Architecture', 'Verbal Identity & Manifesto', 'Master Creative Direction'],
    image: 'https://cdn.myportfolio.com/d387cbf7-56f2-4c39-9a03-0987702e1ef4/5d8d8f01-22bb-4341-922f-f33a1ec20735_rw_1200.jpg?h=d0181c4925db13f04e70b79b5ebcd3c4',
    relatedProjectSlug: 'maya-maison-dart-brand-design',
  },
  {
    number: '02',
    slug: 'branding',
    titleVi: 'Nhận diện Thương hiệu',
    titleEn: 'Brand Identity',
    shortVi: 'Hệ thống biểu tượng, kiểu chữ, bảng màu và ngôn ngữ thị giác mang dấu ấn độc bản.',
    shortEn: 'Distinctive visual systems, bespoke marks, typography, and guidelines built to endure.',
    descriptionVi:
      'Từ cấu trúc hình học kỷ luật đến nét cọ thủ công giàu cảm xúc, chúng tôi xây dựng hệ thống nhận diện nhất quán, có chiều sâu mỹ thuật và vận hành linh hoạt trên mọi điểm chạm vật lý lẫn kỹ thuật số.',
    descriptionEn:
      'From disciplined geometric grids to tactile hand-crafted strokes, we craft cohesive identity systems engineered to travel seamlessly from physical craft to digital flagship.',
    deliverablesVi: ['Logo & Hệ thống biểu tượng', 'Hệ màu sắc & Typography Việt–Anh', 'Brand Guidelines toàn diện', 'Ấn phẩm ứng dụng thương hiệu'],
    deliverablesEn: ['Logo & Geometric Emblem System', 'Color Palette & Bilingual Typography', 'Comprehensive Brand Guidelines', 'Brand Collateral & Touchpoints'],
    image: 'https://cdn.myportfolio.com/d387cbf7-56f2-4c39-9a03-0987702e1ef4/e78dfb46-1045-43fb-8104-c8e81693ed59_rw_1920.jpg?h=206591307019f894a854561597d9d7bd',
    relatedProjectSlug: 'nong-farm-to-grill-brand-design',
  },
  {
    number: '03',
    slug: 'packaging',
    titleVi: 'Thiết kế Bao bì',
    titleEn: 'Packaging Design',
    shortVi: 'Kết cấu bao bì, vật liệu thủ công và giải pháp in ấn nâng tầm trải nghiệm cầm nắm.',
    shortEn: 'Structural packaging, tactile materials, and print finishing that turn objects into artifacts.',
    descriptionVi:
      'Bao bì là bảo tàng thu nhỏ của thương hiệu trên tay khách hàng. Độc Mác nghiên cứu sâu chất liệu giấy mỹ thuật, kỹ thuật ép kim, dập chìm, dây buộc thủ công và giải pháp sản xuất thực tế cho từng dòng sản phẩm.',
    descriptionEn:
      'Packaging is the brand made tangible. We choreograph paper stocks, blind debossing, handmade seals, and print production specs so every unboxing feels intentional.',
    deliverablesVi: ['Ý tưởng & Kết cấu bao bì', 'Minh họa nhãn mác độc quyền', 'Tư vấn chất liệu & Kỹ thuật in', 'Mockup & Giám sát sản xuất mẫu'],
    deliverablesEn: ['Structural & Graphic Packaging', 'Bespoke Label Illustration', 'Material & Print Specification', 'Prototyping & Print Supervision'],
    image: 'https://cdn.myportfolio.com/d387cbf7-56f2-4c39-9a03-0987702e1ef4/d4b583d9-dcdb-4623-90fa-9e50aeb18667_rw_1920.jpg?h=dd82b5dcce414f4ba90d248071257bb4',
    relatedProjectSlug: 'thiet-ke-thuong-hieu-bao-bi-my-thuat-trau-viet',
  },
  {
    number: '04',
    slug: 'illustration',
    titleVi: 'Minh họa Mỹ thuật',
    titleEn: 'Illustration & Cultural Art',
    shortVi: 'Nghệ thuật vẽ tay tinh tế, đối thoại giữa mỹ thuật dân gian Việt Nam và hơi thở đương đại.',
    shortEn: 'Hand-drawn botanical and folk-inspired artworks bridging Vietnamese heritage with modern craft.',
    descriptionVi:
      'Thay vì sử dụng hình ảnh khuôn mẫu, đội ngũ họa sĩ Độc Mác trực tiếp phác thảo tay từng đường nét — kế thừa tinh thần tranh Đông Hồ, sơn mài, hoa văn bản địa để tạo ra tác phẩm độc quyền cho thương hiệu.',
    descriptionEn:
      'Rejecting stock clichés, our illustrators draw by hand with ink and pigment—translating Dong Ho woodblocks, lacquer depth, and native motifs into proprietary brand art.',
    deliverablesVi: ['Minh họa vẽ tay độc quyền', 'Họa tiết hoa văn thương hiệu (Key Visual)', 'Tranh kể chuyện văn hóa', 'Bộ sưu tập quà tặng & Lịch nghệ thuật'],
    deliverablesEn: ['Bespoke Hand-Drawn Artworks', 'Proprietary Pattern Systems', 'Cultural Storytelling Prints', 'Seasonal Gift & Edition Art'],
    image: 'https://cdn.myportfolio.com/d387cbf7-56f2-4c39-9a03-0987702e1ef4/defb81f4-af04-4404-b743-3a0e8320908e_rw_1200.jpg?h=23ef19b05ab803ae8f61bee8b8360439',
    relatedProjectSlug: 'mid-autumn-corporate-gifts-hand-drawn-art',
  },
  {
    number: '05',
    slug: 'art-direction',
    titleVi: 'Định hướng Mỹ thuật',
    titleEn: 'Art Direction',
    shortVi: 'Chỉ đạo thị giác cho chiến dịch, nhiếp ảnh thương hiệu, triển lãm và ấn phẩm biên tập.',
    shortEn: 'Cohesive visual direction across campaigns, still-life photography, exhibitions, and print.',
    descriptionVi:
      'Chúng tôi dẫn dắt ánh sáng, bố cục, đạo cụ, vật liệu và cảm xúc thị giác để mọi khung hình thương hiệu đều mang phong thái biên tập chuẩn mực và không thể nhầm lẫn.',
    descriptionEn:
      'We orchestrate light, composition, tactile props, and editorial pacing so every campaign frame carries unmistakable gallery-level authority.',
    deliverablesVi: ['Concept & Moodboard chiến dịch', 'Chỉ đạo nhiếp ảnh sản phẩm & Không gian', 'Biên tập ấn phẩm Lookbook / Monograph', 'Định hướng triển lãm thương hiệu'],
    deliverablesEn: ['Campaign Concept & Direction', 'Still-Life & Architectural Shoots', 'Monograph & Editorial Lookbooks', 'Brand Exhibition Curation'],
    image: 'https://cdn.myportfolio.com/d387cbf7-56f2-4c39-9a03-0987702e1ef4/18caa952-ff8a-40cd-954d-30bcbff0fc5c_rw_1200.jpg?h=8c2f42aec478e96c4615b4e419f3cd84',
    relatedProjectSlug: 'docmac-traditional-art-in-vietnam',
  },
  {
    number: '06',
    slug: 'interior',
    titleVi: 'Thiết kế Không gian',
    titleEn: 'Interior & Brand Space',
    shortVi: 'Kiến trúc nội thất F&B, quán café, bar, cửa hàng thời trang và không gian thương hiệu Wabi-Sabi.',
    shortEn: 'Wabi-Sabi hospitality interiors, cafés, bars, flagship retail, and spatial brand architecture.',
    descriptionVi:
      'Độc Mác mở rộng bản sắc thương hiệu vào không gian ba chiều — kết hợp vật liệu mộc, ánh sáng tự nhiên, triết lý Wabi-Sabi và thi công trọn gói cho nhà hàng, café, bar và showroom.',
    descriptionEn:
      'We translate brand DNA into three-dimensional architecture—uniting raw plaster, charred timber, natural light, and turnkey interior build for hospitality and retail.',
    deliverablesVi: ['Ý tưởng không gian & Bố trí công năng', 'Thiết kế 3D kiến trúc – nội thất', 'Hồ sơ kỹ thuật & Vật liệu Wabi-Sabi', 'Thi công & Giám sát hoàn thiện'],
    deliverablesEn: ['Spatial Concept & Zoning', '3D Interior Architecture', 'Wabi-Sabi Material Specification', 'Turnkey Build & Art Supervision'],
    image: 'https://cdn.myportfolio.com/d387cbf7-56f2-4c39-9a03-0987702e1ef4/532105ce-103b-4fa8-8349-929dc6cccf3d_rw_1200.jpg?h=1fbb8f15a8a6804726aaab7175cc810f',
    relatedProjectSlug: 'fenice-bar-interior-design-contruction',
  },
  {
    number: '07',
    slug: 'digital',
    titleVi: 'Trải nghiệm Số',
    titleEn: 'Digital Experience',
    shortVi: 'Website flagship mang tinh thần triển lãm nghệ thuật, tương tác mượt mà và kể chuyện thương hiệu.',
    shortEn: 'Flagship websites conceived as digital galleries, interactive portfolios, and brand ecosystems.',
    descriptionVi:
      'Không rập khuôn theo template đại trà, chúng tôi thiết kế nền tảng số có nhịp điệu biên tập, chuẩn SEO, đa ngôn ngữ và kết nối trực tiếp vào hành trình chuyển đổi khách hàng.',
    descriptionEn:
      'Moving beyond generic templates, we design editorial digital flagships with refined typography, bilingual fluency, and seamless conversion architecture.',
    deliverablesVi: ['UX Architecture & Storytelling', 'UI Design System chuẩn thương hiệu', 'Interactive Portfolio & Exhibition', 'Phát triển Full-stack & CMS'],
    deliverablesEn: ['UX Architecture & Storytelling', 'Bespoke Digital Design Systems', 'Interactive Galleries & Tools', 'Full-Stack & CMS Engineering'],
    image: 'https://cdn.myportfolio.com/d387cbf7-56f2-4c39-9a03-0987702e1ef4/47320b6d-347f-4a60-a7ba-ba9e17a4b50a_rw_1920.jpg?h=241afcb5f8bc14eb1e6e75a8c06179b1',
    relatedProjectSlug: 'startek-co-rebranding-design',
  },
];

// All 32 verified portfolio projects and studio profile boards synced directly from https://docmac.design/
// Zero duplicate images across coverImage and galleryImages (92 globally unique official assets).
export { DOCMAC_REAL_PROJECTS as INITIAL_PROJECTS, DOCMAC_PROFILE_BOARDS } from './docmacPortfolio';

export const INITIAL_ART_LIBRARY: ArtLibraryEntry[] = [
  {
    id: 'tranh-dong-ho',
    slug: 'tranh-dong-ho',
    accessionNo: 'DM-ARC-001',
    titleVi: 'Tranh Dân Gian Đông Hồ',
    titleEn: 'Dong Ho Folk Woodblock Prints',
    category: 'Tranh dân gian',
    period: 'Thế kỷ XVI – Đương đại',
    region: 'Bắc Ninh, Đồng bằng Bắc Bộ',
    medium: 'Khắc ván gỗ mít, màu khoáng tự nhiên trên giấy Dó điệp',
    descriptionVi:
      'Tranh Đông Hồ là một trong những dòng tranh khắc gỗ dân gian tiêu biểu nhất của mỹ thuật Việt Nam. Nghệ nhân sử dụng gỗ mít mềm để khắc ván nét và ván màu, in hoàn toàn thủ công trên nền giấy Dó quét bột vỏ sò điệp lấp lánh ánh tự nhiên.',
    descriptionEn:
      'One of Vietnam’s most revered folk woodblock traditions, Dong Ho prints are hand-pressed from carved jackfruit wood blocks onto fibrous handmade Do paper coated with crushed iridescent scallop shells.',
    symbolismVi:
      'Phản ánh ước vọng phồn thực, hòa hợp thiên nhiên, tinh thần lạc quan và trí tuệ hóm hỉnh của đời sống làng quê Việt.',
    symbolismEn:
      'Embodies rural optimism, agrarian harmony, witty social commentary, and auspicious wishes for abundance and kinship.',
    contemporaryAppVi:
      'Ứng dụng vào cấu trúc minh họa phẳng có chiều sâu nét khắc, bảng màu khoáng mộc cho bao bì nông sản, quà tặng văn hóa và nhận diện thương hiệu bản địa.',
    contemporaryAppEn:
      'Inspires bold woodcut contour hierarchy, unbleached tactile substrates, and mineral color palettes in modern Vietnamese packaging and editorial identity.',
    palette: ['#A00000', '#111111', '#E7DFD2', '#B49B70', '#596B60'],
    imageUrl: '/src/assets/images/art_dong_ho_woodblock_1797680654175.jpg',
    copyrightNote: 'Tư liệu nghiên cứu mỹ thuật — DOCMAC Art Library (Ảnh lưu trữ gốc).',
  },
  {
    id: 'nghe-thuat-son-mai',
    slug: 'nghe-thuat-son-mai',
    accessionNo: 'DM-ARC-002',
    titleVi: 'Nghệ Thuật Sơn Mài Truyền Thống',
    titleEn: 'Vietnamese Son Mai Lacquerware',
    category: 'Sơn mài',
    period: 'Cổ truyền – Mỹ thuật Đông Dương – Đương đại',
    region: 'Bắc Bộ & Bình Dương, Việt Nam',
    medium: 'Nhựa cây sơn ta, son chu sa, vỏ trứng, thếp vàng bạc trên vóc gỗ',
    descriptionVi:
      'Khác với nhiều kỹ thuật hội họa khác, sơn mài Việt Nam đòi hỏi quy trình mài nhiều lớp kiên nhẫn trong nước để lộ ra chiều sâu kỳ ảo của sắc đỏ son, đen cánh gián và ánh vàng quỳ ẩn hiện dưới lớp nhựa sơn trong suốt.',
    descriptionEn:
      'Unlike surface painting, Vietnamese Son Mai builds dozens of organic tree-sap lacquer layers, cinnabar pigment, eggshell, and gold leaf—patiently sanded underwater to reveal luminous depth.',
    symbolismVi:
      'Biểu trưng cho sự kiên định, chiều sâu nội tâm và vẻ đẹp chỉ bộc lộ sau quá trình tôi luyện cùng thời gian.',
    symbolismEn:
      'Symbolizes patience, inner depth, and beauty revealed only through disciplined craft and the passage of time.',
    contemporaryAppVi:
      'Truyền cảm hứng trực tiếp cho sắc đỏ DOCMAC Crimson (#A00000), bề mặt hoàn thiện sâu trên hộp quà cao cấp và vật liệu điểm nhấn trong không gian nội thất.',
    contemporaryAppEn:
      'Directly informs deep oxblood-crimson focal accents, tactile layered finishes in luxury rigid boxes, and gallery-grade architectural panels.',
    palette: ['#7A0A0A', '#111111', '#B49B70', '#EDE7DA'],
    imageUrl: '/src/assets/images/art_son_mai_lacquer_1797680655602.jpg',
    copyrightNote: 'Tư liệu nghiên cứu mỹ thuật — DOCMAC Art Library (Ảnh lưu trữ gốc).',
  },
  {
    id: 'tranh-hang-trong',
    slug: 'tranh-hang-trong',
    accessionNo: 'DM-ARC-003',
    titleVi: 'Tranh Hàng Trống & Nghệ Thuật Vờn Màu',
    titleEn: 'Hang Trong Prints & Hand-Tinted Nuance',
    category: 'Tranh dân gian',
    period: 'Thế kỷ XVII – XX',
    region: 'Phố cổ Hà Nội',
    medium: 'Ván khắc nét đen kết hợp tô vờn màu nước bằng bút lông thủ công',
    descriptionVi:
      'Ra đời giữa chốn kinh kỳ Thăng Long, tranh Hàng Trống chỉ dùng một bản khắc gỗ cho nét đen thanh mảnh, sau đó nghệ nhân dùng bút lông mềm vờn chuyển sắc mượt mà, tạo nên khí chất thanh tao và tinh tế của mỹ thuật đô thị.',
    descriptionEn:
      'Born in historic Hanoi, Hang Trong prints combine a single delicate black key-block with masterful hand-brushed color gradations, yielding an aristocratic urban elegance.',
    symbolismVi:
      'Tôn vinh vẻ đẹp lễ nghi, đời sống tâm linh và phong thái nho nhã của văn hóa đô thị cổ Việt Nam.',
    symbolismEn:
      'Celebrates ritual grace, spiritual poise, and refined urban artistry from historic Thang Long.',
    contemporaryAppVi:
      'Định hướng kỹ thuật vẽ nét mảnh kết hợp mảng chuyển sắc nhẹ nhàng trong minh họa biên tập, bao bì trà – hương trầm và thương hiệu thời trang cao cấp.',
    contemporaryAppEn:
      'Guides fine ink linework paired with restrained tonal washes for tea packaging, editorial essays, and cultural luxury brands.',
    palette: ['#111111', '#A00000', '#596B60', '#F5F2EB'],
    imageUrl: '/src/assets/images/art_hang_trong_painting_1797680654670.jpg',
    copyrightNote: 'Tư liệu nghiên cứu mỹ thuật — DOCMAC Art Library (Ảnh lưu trữ gốc).',
  },
  {
    id: 'gom-va-wabisabi-viet',
    slug: 'gom-va-wabisabi-viet',
    accessionNo: 'DM-ARC-004',
    titleVi: 'Gốm Mộc Truyền Thống & Tinh Thần Wabi-Sabi',
    titleEn: 'Raw Traditional Ceramics & Wabi-Sabi',
    category: 'Gốm truyền thống',
    period: 'Lý – Trần – Đương đại',
    region: 'Bát Tràng, Chu Đậu, Lái Thiêu',
    medium: 'Đất sét bản địa, men tro tự nhiên, nung củi mộc',
    descriptionVi:
      'Vẻ đẹp của gốm Việt cổ nằm ở độ bất toàn tự nhiên của men tro, dáng bình phóng khoáng và sắc đất nung mộc mạc — gặp gỡ sâu sắc với triết lý Wabi-Sabi tôn vinh sự giản dị, nguyên bản và dấu ấn thời gian.',
    descriptionEn:
      'Historic Vietnamese ceramics celebrate organic ash glazes, unpretentious forms, and raw earthenware—resonating deeply with Wabi-Sabi appreciation for impermanence and honest materiality.',
    symbolismVi:
      'Khơi gợi sự tĩnh tại, khiêm nhường và kết nối trực tiếp giữa bàn tay con người với đất trời.',
    symbolismEn:
      'Evokes stillness, humility, and an unmediated connection between human hands and natural earth.',
    contemporaryAppVi:
      'Nền tảng cho ngôn ngữ thiết kế không gian F&B, bảng màu Warm Ivory (#F5F2EB) – Paper Beige (#E7DFD2) và triết lý khoảng trắng trong thiết kế Độc Mác.',
    contemporaryAppEn:
      'Underpins DOCMAC’s hospitality interior architecture, Warm Ivory & Paper Beige palette tokens, and disciplined use of architectural negative space.',
    palette: ['#F5F2EB', '#E7DFD2', '#6C7356', '#7B5C3F'],
    imageUrl: '/src/assets/images/art_bat_trang_ceramics_1797680658156.jpg',
    copyrightNote: 'Tư liệu nghiên cứu mỹ thuật — DOCMAC Art Library (Ảnh lưu trữ gốc).',
  },
  {
    id: 'hoa-van-cung-dinh-hue',
    slug: 'hoa-van-cung-dinh-hue',
    accessionNo: 'DM-ARC-005',
    titleVi: 'Hoa Văn Cung Đình Huế & Chạm Khắc Gỗ',
    titleEn: 'Hue Imperial Motifs & Architectural Relief',
    category: 'Hoa văn cung đình',
    period: 'Triều Nguyễn (1802 – 1945)',
    region: 'Cố đô Huế, Miền Trung Việt Nam',
    medium: 'Chạm lộng gỗ lim, thếp vàng cũ, đồ án mây cuốn – hoa sen',
    descriptionVi:
      'Nghệ thuật trang trí cung đình Huế gây ấn tượng bởi tỷ lệ đăng đối nghiêm cẩn, đường lượn mây nước mềm mại và tiết chế sắc vàng trên nền gỗ trầm và tường vôi đỏ phai màu theo thời gian.',
    descriptionEn:
      'Imperial Hue architectural ornament balances disciplined symmetry with fluid cloud scrolls, lotus carvings, and restrained aged gold traces against weathered terracotta plaster.',
    symbolismVi:
      'Đại diện cho trật tự thẩm mỹ, sự trường tồn và nét uy nghi điềm tĩnh của di sản kiến trúc Việt.',
    symbolismEn:
      'Represents harmonic proportion, quiet majesty, and architectural continuity across centuries.',
    contemporaryAppVi:
      'Chuyển hóa thành hệ khung viền editorial, họa tiết dập chìm tinh xảo trên hộp quà Tết cao cấp và ngôn ngữ không gian nhà hàng di sản.',
    contemporaryAppEn:
      'Translated into blind-debossed borders, bespoke monogram frames, and calm heritage dining room facades.',
    palette: ['#9A6751', '#B49B70', '#4A3D33', '#2B2927'],
    imageUrl: '/src/assets/images/art_hue_imperial_motifs_1797680675734.jpg',
    copyrightNote: 'Tư liệu nghiên cứu mỹ thuật — DOCMAC Art Library (Ảnh lưu trữ gốc).',
  },
  {
    id: 'tranh-lua-viet-nam',
    slug: 'tranh-lua-viet-nam',
    accessionNo: 'DM-ARC-006',
    titleVi: 'Tranh Lụa Việt Nam & Sắc Độ Mỏng Nhẹ',
    titleEn: 'Vietnamese Silk Painting & Atmospheric Washes',
    category: 'Tranh lụa',
    period: 'Đầu thế kỷ XX – Đương đại',
    region: 'Hà Nội & Nam Bộ',
    medium: 'Màu nước khoáng thấm xuyên sợi lụa tơ tằm tự nhiên',
    descriptionVi:
      'Khởi sắc mạnh mẽ từ thời Trường Cao đẳng Mỹ thuật Đông Dương, tranh lụa Việt Nam sử dụng chính thớ dệt óng nhẹ của lụa tơ tằm làm chất liệu tạo ánh sáng, mang đến vẻ đẹp thơ mộng, mờ ảo và sâu lắng.',
    descriptionEn:
      'Elevated during the Indochina fine-art era, Vietnamese silk painting lets luminous translucent washes seep into handwoven raw silk fibers, achieving quiet poetic atmosphere.',
    symbolismVi:
      'Gợi cảm xúc mềm mại, chất thơ Đông Phương và nét thanh nhã đặc trưng trong mỹ cảm người Việt.',
    symbolismEn:
      'Evokes lyrical softness, Eastern poetic stillness, and timeless grace.',
    contemporaryAppVi:
      'Phù hợp cho nhận diện thương hiệu mỹ phẩm thiên nhiên, trà đặc sản, spa trị liệu và các ấn phẩm sách ảnh nghệ thuật.',
    contemporaryAppEn:
      'Ideal visual reference for botanical skincare, artisanal tea lines, wellness retreats, and editorial lookbooks.',
    palette: ['#E9E5DB', '#9AA99B', '#7C6D5D', '#C9B3A8'],
    imageUrl: '/src/assets/images/art_vietnamese_silk_painting_1797680679681.jpg',
    copyrightNote: 'Tư liệu nghiên cứu mỹ thuật — DOCMAC Art Library (Ảnh lưu trữ gốc).',
  },
  {
    id: 'typography-viet-nam-va-an-trien',
    slug: 'typography-viet-nam-va-an-trien',
    accessionNo: 'DM-ARC-007',
    titleVi: 'Typography Việt Nam & Nghệ Thuật Ấn Triện',
    titleEn: 'Vietnamese Typography & Seal Craftsmanship',
    category: 'Typography Việt Nam',
    period: 'Quốc ngữ cổ điển – Đương đại',
    region: 'Toàn quốc',
    medium: 'Ngòi viết đồng, khuôn chữ gỗ khắc tay, ấn triện đá chu sa',
    descriptionVi:
      'Hệ thống dấu thanh điệu tiếng Việt tạo nên nhịp điệu thị giác đặc biệt mà không ngôn ngữ nào khác có được. Khi kết hợp cùng kỷ luật bố cục ấn triện đỏ son, typography Việt trở thành yếu tố tạo hình quyền lực.',
    descriptionEn:
      'Vietnamese diacritics create an unmistakable architectural rhythm. Paired with cinnabar stone-seal restraint and woodblock spacing, native typography becomes an iconic brand signature.',
    symbolismVi:
      'Khẳng định niềm tự hào ngôn ngữ mẹ đẻ và tư duy thiết kế bản địa sánh ngang chuẩn mực quốc tế.',
    symbolismEn:
      'Affirms linguistic pride and elevates native Vietnamese craft to international editorial standards.',
    contemporaryAppVi:
      'Xây dựng hệ thống kiểu chữ có dấu cân đối, sắc nét cho tiêu đề editorial, biển hiệu kiến trúc và hệ thống nhận diện song ngữ Việt – Anh.',
    contemporaryAppEn:
      'Shapes crisp diacritic balancing across bilingual display headlines, architectural wayfinding, and brand monographs.',
    palette: ['#111111', '#A00000', '#2E435A', '#F5F2EB'],
    imageUrl: '/src/assets/images/art_vietnamese_typography_1797680679150.jpg',
    copyrightNote: 'Tư liệu nghiên cứu mỹ thuật — DOCMAC Art Library (Ảnh lưu trữ gốc).',
  },
  {
    id: 'det-tho-cam-va-nhuom-cham',
    slug: 'det-tho-cam-va-nhuom-cham',
    accessionNo: 'DM-ARC-008',
    titleVi: 'Dệt Thổ Cẩm, Lụa Thô & Nhuộm Chàm',
    titleEn: 'Heritage Brocade, Raw Silk & Indigo Dyeing',
    category: 'Dệt & Chất liệu',
    period: 'Cổ truyền – Đương đại',
    region: 'Tây Bắc, Tây Nguyên & Vạn Phúc',
    medium: 'Sợi lanh dệt tay, tơ tằm mộc, vẽ sáp ong và nhuộm chàm tự nhiên',
    descriptionVi:
      'Mỗi thớ vải chàm và mảnh thổ cẩm Việt là một bản đồ ký ức bằng hình học — nơi sáp ong, sợi tơ thô và thuốc nhuộm thực vật hòa quyện tạo nên kết cấu bề mặt giàu chiều sâu xúc giác.',
    descriptionEn:
      'Every Vietnamese indigo cloth and brocade strip encodes geometric memory—beeswax resist, raw tussah silk, and botanical dyes building rich tactile depth.',
    symbolismVi:
      'Thể hiện tinh thần gắn bó bền bỉ với đất đai, bàn tay người phụ nữ Việt và sự đa dạng văn hóa 54 dân tộc.',
    symbolismEn:
      'Honors enduring craft stewardship, natural living, and the rich textile mosaic of Vietnam’s highland and lowland cultures.',
    contemporaryAppVi:
      'Ứng dụng trực tiếp vào túi vải quà tặng, nhãn mác thời trang bền vững, họa tiết bao bì cà phê – nông sản đặc sản vùng cao.',
    contemporaryAppEn:
      'Directly inspires woven garment tags, sustainable gift totes, and specialty highland coffee or craft food packaging.',
    palette: ['#1B3448', '#A55A37', '#E6DEC8', '#9D7F44'],
    imageUrl: '/src/assets/images/art_silk_brocade_textile_1797680677276.jpg',
    copyrightNote: 'Tư liệu nghiên cứu mỹ thuật — DOCMAC Art Library (Ảnh lưu trữ gốc).',
  },
];

export const INITIAL_JOURNAL: JournalArticle[] = [
  {
    id: 'di-san-viet-trong-thiet-ke-duong-dai',
    slug: 'di-san-viet-trong-thiet-ke-duong-dai',
    titleVi: 'Khi Di Sản Mỹ Thuật Việt Không Chỉ Nằm Trong Bảo Tàng',
    titleEn: 'Beyond the Museum: Bringing Vietnamese Heritage into Living Brands',
    category: 'Cultural Research',
    excerptVi:
      'Làm thế nào để chất liệu tranh dân gian, sơn mài và gốm mộc bước vào thương hiệu đương đại một cách tự nhiên, không gượng ép?',
    excerptEn:
      'How folk woodblocks, lacquer depth, and raw ceramics can enter modern commercial brands with honesty rather than nostalgia.',
    bodyVi:
      'Nhiều thương hiệu khi tiếp cận văn hóa Việt thường dừng lại ở việc sao chép nguyên bản một hoa văn cổ lên bao bì. Tại Độc Mác, chúng tôi tin rằng di sản chỉ thực sự sống khi được thấu hiểu từ nguyên lý tạo hình, chất liệu và tinh thần ứng xử với thiên nhiên.\n\nKhi nghiên cứu tranh Đông Hồ, điều quý giá không chỉ nằm ở hình tượng con vật hay cây cỏ, mà ở kỷ luật nét khắc gỗ, độ tương phản dứt khoát giữa mảng đặc – mảng rỗng và sự chân thực của giấy Dó. Khi dịch chuyển tinh thần đó vào nhận diện thương hiệu đương đại, tác phẩm vừa mang căn cước Việt Nam sâu sắc, vừa đủ tinh giản để đối thoại trên sân chơi quốc tế.',
    bodyEn:
      'Too often, heritage branding stops at pasting historical ornaments onto modern packaging. At DOCMAC, we believe cultural heritage comes alive only when we study its structural principles, material honesty, and human spirit.\n\nWhen examining Dong Ho woodblocks, the enduring lesson lies not merely in literal imagery, but in the decisive rhythm of positive and negative space, carved line tension, and mineral pigment restraint. Translated thoughtfully, a brand feels unmistakably Vietnamese while standing effortlessly alongside international peers.',
    author: 'DOCMAC Editorial Desk',
    readTimeMinutes: 5,
    dateLabel: 'Tháng 11, 2026',
    coverImage: STUDIO_VISUALS.dongHoCraft,
    status: 'published',
  },
  {
    id: 'wabi-sabi-va-khong-gian-thuong-hieu',
    slug: 'wabi-sabi-va-khong-gian-thuong-hieu',
    titleVi: 'Wabi-Sabi Trong Không Gian Thương Hiệu: Vẻ Đẹp Của Sự Tiết Chế',
    titleEn: 'Wabi-Sabi in Brand Spaces: The Architecture of Restraint',
    category: 'Interior & Space',
    excerptVi:
      'Giữa những đô thị dày đặc ánh đèn và tiếng ồn, khoảng lặng của vật liệu thô mộc lại trở thành thứ xa xỉ đáng nhớ nhất.',
    excerptEn:
      'In hyper-stimulated cities, raw materiality, natural shadow, and architectural silence have become the rarest luxury.',
    bodyVi:
      'Trong thiết kế không gian F&B và cửa hàng thương hiệu, cám dỗ lớn nhất là nhồi nhét thật nhiều chi tiết trang trí. Triết lý Wabi-Sabi dạy chúng ta điều ngược lại: hãy để ánh nắng chiều, vết bay trên tường vôi và thớ gỗ tự nhiên cất tiếng.\n\nTại Độc Mác, mỗi dự án không gian đều bắt đầu từ câu chuyện thương hiệu trước khi vẽ mặt bằng. Ánh sáng đi qua đâu, khách hàng chạm tay vào chất liệu nào đầu tiên, và cảm giác lắng đọng còn ở lại sau khi rời đi — đó mới là bản chất của thiết kế không gian có mục đích.',
    bodyEn:
      'In hospitality and retail interiors, the loudest temptation is excess decoration. Wabi-Sabi teaches the opposite discipline: allow afternoon light, hand-troweled plaster, and honest timber to speak without clutter.\n\nEvery spatial commission at DOCMAC begins with brand positioning before drafting floorplans—choreographing first tactile touchpoints, sightlines, and the quiet emotional resonance guests carry home.',
    author: 'DOCMAC Spatial Studio',
    readTimeMinutes: 4,
    dateLabel: 'Tháng 10, 2026',
    coverImage: STUDIO_VISUALS.interiorWabisabi,
    status: 'published',
  },
  {
    id: 'nghe-thuat-ve-tay-thoi-ky-so',
    slug: 'nghe-thuat-ve-tay-thoi-ky-so',
    titleVi: 'Vì Sao Nét Vẽ Tay Thủ Công Vẫn Là Linh Hồn Của Thiết Kế Độc Bản',
    titleEn: 'Why Hand-Drawn Craft Remains the Soul of Original Brand Design',
    category: 'Design Process',
    excerptVi:
      'Công nghệ giúp tăng tốc quy trình, nhưng rung động từ bàn tay người họa sĩ trên mặt giấy mới tạo ra thứ cảm xúc không thể sao chép.',
    excerptEn:
      'Technology accelerates exploration, yet the subtle tremor of ink on cotton paper creates emotional signature no template can replicate.',
    bodyVi:
      'Ở xưởng sáng tạo Độc Mác trên đường Lê Văn Huân, rất nhiều dự án vẫn khởi đầu bằng bút mực, giấy nhám và những trang phác thảo kín tay trước khi mở màn hình máy tính.\n\nNét vẽ tay không nhằm chống lại công nghệ, mà để giữ lại nhịp thở con người trong từng đường cong biểu tượng hay hình minh họa bao bì. Khi một thương hiệu dám đầu tư vào sự nguyên bản ngay từ nét phác đầu tiên, khách hàng sẽ cảm nhận được sự trân trọng đó ngay từ cái nhìn đầu tiên.',
    bodyEn:
      'Inside our Ho Chi Minh City studio, most commissions still begin with ink brushes, raw cotton paper, and tactile color swatches long before a screen lights up.\n\nHand-drawn illustration is not a rejection of technology—it is a commitment to human presence. When a brand invests in original craft from the very first sketch, audiences recognize that care instantaneously.',
    author: 'DOCMAC Art Direction',
    readTimeMinutes: 4,
    dateLabel: 'Tháng 09, 2026',
    coverImage: STUDIO_VISUALS.craftSketching,
    status: 'published',
  },
];

export const WORKING_PROCESS: ProcessStep[] = [
  {
    number: '01',
    titleEn: 'Discover',
    titleVi: 'Khám phá',
    detailVi: 'Lắng nghe tầm nhìn nhà sáng lập, bối cảnh doanh nghiệp, mục tiêu thương mại và câu chuyện cốt lõi.',
    detailEn: 'Immersing in founder vision, business goals, audience realities, and core brand ambitions.',
    outputVi: 'Creative Brief & Phạm vi dự án',
    outputEn: 'Aligned Creative Brief & Scope',
  },
  {
    number: '02',
    titleEn: 'Research',
    titleVi: 'Nghiên cứu',
    detailVi: 'Khảo sát thị trường, đối thủ, chất liệu văn hóa bản địa và các mã thị giác đặc trưng của ngành hàng.',
    detailEn: 'Auditing competitive landscape, cultural archetypes, historical motifs, and material opportunities.',
    outputVi: 'Báo cáo Insights & Cultural Audit',
    outputEn: 'Research & Cultural Insights Deck',
  },
  {
    number: '03',
    titleEn: 'Define',
    titleVi: 'Định hướng',
    detailVi: 'Xác lập chiến lược định vị, hệ từ khóa mỹ thuật, bảng tâm trạng (Moodboard) và trục ý tưởng chủ đạo.',
    detailEn: 'Crystallizing positioning, aesthetic pillars, moodboards, and the governing creative concept.',
    outputVi: 'Chiến lược & Creative Direction',
    outputEn: 'Strategy & Art Direction Manifesto',
  },
  {
    number: '04',
    titleEn: 'Create',
    titleVi: 'Sáng tạo',
    detailVi: 'Phác thảo tay, phát triển biểu tượng, minh họa độc quyền, thiết kế bao bì hoặc phối cảnh không gian 3D.',
    detailEn: 'Hand-sketching, crafting bespoke marks, original illustrations, packaging structures, or spatial models.',
    outputVi: 'Phương án Thiết kế & Trình bày Concept',
    outputEn: 'Design Concepts & Tactile Applications',
  },
  {
    number: '05',
    titleEn: 'Refine',
    titleVi: 'Hoàn thiện',
    detailVi: 'Tinh chỉnh tỷ lệ, sắc độ, chất liệu in ấn/thi công thông qua phản hồi trực tiếp trên Client Portal.',
    detailEn: 'Precision tuning of geometry, color proofs, material prototypes, and client review rounds.',
    outputVi: 'Bản mẫu (Prototype) & Phê duyệt cuối',
    outputEn: 'Approved Prototypes & Final Sign-off',
  },
  {
    number: '06',
    titleEn: 'Deliver',
    titleVi: 'Bàn giao',
    detailVi: 'Hoàn thiện hồ sơ kỹ thuật, Brand Guidelines, file gốc chuẩn sản xuất và đồng hành giám sát triển khai.',
    detailEn: 'Delivering production-ready master files, Brand Guidelines, and print/construction supervision.',
    outputVi: 'Bộ Tài sản Master & Guidelines',
    outputEn: 'Master Assets, Guidelines & Handover',
  },
];

export const DESIGN_STYLES = [
  { id: 'Minimalism', nameVi: 'Tối giản (Minimalism)', nameEn: 'Minimalism', mood: 'Clean geometry, quiet luxury, structured negative space.', palette: ['#FFFFFF', '#111111', '#E7DFD2', '#444444'] },
  { id: 'Wabi-Sabi', nameVi: 'Wabi-Sabi', nameEn: 'Wabi-Sabi', mood: 'Raw plaster, organic patina, imperfect natural harmony.', palette: ['#F5F2EB', '#E7DFD2', '#444444', '#596B60'] },
  { id: 'Indochine', nameVi: 'Đông Dương (Indochine)', nameEn: 'Indochine', mood: 'Tropical heritage elegance, dark timber, archival brass.', palette: ['#111111', '#B49B70', '#F5F2EB', '#596B60'] },
  { id: 'Heritage', nameVi: 'Di sản (Heritage)', nameEn: 'Heritage', mood: 'Cinnabar lacquer, cultural ceremony, timeless provenance.', palette: ['#A00000', '#111111', '#F5F2EB', '#B49B70'] },
  { id: 'Contemporary', nameVi: 'Đương đại (Contemporary)', nameEn: 'Contemporary', mood: 'Confident contrast, international editorial balance.', palette: ['#111111', '#FFFFFF', '#A00000', '#444444'] },
  { id: 'Luxury', nameVi: 'Cao cấp (Luxury)', nameEn: 'Luxury', mood: 'Restrained opulence, tactile debossing, museum poise.', palette: ['#111111', '#B49B70', '#F5F2EB', '#A00000'] },
  { id: 'Editorial', nameVi: 'Biên tập (Editorial)', nameEn: 'Editorial', mood: 'Expressive serif hierarchy, asymmetric magazine rhythm.', palette: ['#F5F2EB', '#111111', '#A00000', '#E7DFD2'] },
  { id: 'Modernist', nameVi: 'Hiện đại (Modernist)', nameEn: 'Modernist', mood: 'Architectural grid discipline, bold Swiss-inspired forms.', palette: ['#FFFFFF', '#111111', '#A00000', '#444444'] },
  { id: 'Brutalism', nameVi: 'Thô mộc (Brutalism)', nameEn: 'Brutalism', mood: 'Monolithic concrete planes, unapologetic raw typography.', palette: ['#111111', '#444444', '#E7DFD2', '#A00000'] },
  { id: 'Organic', nameVi: 'Tự nhiên (Organic)', nameEn: 'Organic', mood: 'Botanical ink lines, unbleached paper, earthy warmth.', palette: ['#F5F2EB', '#596B60', '#B49B70', '#444444'] },
  { id: 'Vietnamese Folk Art', nameVi: 'Mỹ thuật Dân gian Việt', nameEn: 'Vietnamese Folk Art', mood: 'Woodblock rhythm, Do paper fibers, natural mineral pigments.', palette: ['#A00000', '#111111', '#E7DFD2', '#B49B70'] },
  { id: 'Experimental', nameVi: 'Thể nghiệm (Experimental)', nameEn: 'Experimental', mood: 'Boundary-pushing composition, kinetic digital expression.', palette: ['#111111', '#A00000', '#FFFFFF', '#596B60'] },
];

// 42 verified official client & partner logos extracted directly from DOCMAC Design's official profile sheet (https://docmac.design/profile-docmac-design-co-ltd).
// Rendered seamlessly with mix-blend-multiply on crisp white/ivory surfaces. Admins can still override or add SVG/PNG marks in /admin.
export const INITIAL_CLIENT_LOGOS: ClientLogoItem[] = [
  { id: 'vtv', name: 'VTV', monogram: 'VTV', sector: 'National Television', logoUrl: '/assets/clients/vtv.png', altText: 'Logo VTV — Độc Mác Design Client', orderIndex: 1, active: true },
  { id: 'mercedes-benz', name: 'Mercedes-Benz', monogram: 'MB', sector: 'Automotive', logoUrl: '/assets/clients/mercedes-benz.png', altText: 'Logo Mercedes-Benz — Độc Mác Design Client', orderIndex: 2, active: true },
  { id: 'richy', name: 'Richy', monogram: 'RC', sector: 'FMCG & Confectionery', logoUrl: '/assets/clients/richy.png', altText: 'Logo Richy — Độc Mác Design Client', orderIndex: 3, active: true },
  { id: 'mtp-entertainment', name: 'M-TP Entertainment', monogram: 'MTP', sector: 'Entertainment', logoUrl: '/assets/clients/mtp-entertainment.png', altText: 'Logo M-TP Entertainment — Độc Mác Design Client', orderIndex: 4, active: true },
  { id: 'california-fitness', name: 'California Fitness & Yoga', monogram: 'CF', sector: 'Wellness & Fitness', logoUrl: '/assets/clients/california-fitness.png', altText: 'Logo California Fitness & Yoga — Độc Mác Design Client', orderIndex: 5, active: true },
  { id: 'pvi-insurance', name: 'PVI Insurance', monogram: 'PVI', sector: 'PetroVietnam Insurance', logoUrl: '/assets/clients/pvi-insurance.png', altText: 'Logo PVI Insurance — Độc Mác Design Client', orderIndex: 6, active: true },
  { id: 'tvs-securities', name: 'TVS Capital', monogram: 'TVS', sector: 'Investment & Finance', logoUrl: '/assets/clients/tvs-securities.png', altText: 'Logo TVS — Độc Mác Design Client', orderIndex: 7, active: true },
  { id: 'ancarat', name: 'ANCARAT', monogram: 'AC', sector: 'Fine Jewelry', logoUrl: '/assets/clients/ancarat.png', altText: 'Logo Ancarat — Độc Mác Design Client', orderIndex: 8, active: true },
  { id: 'hanna-instruments', name: 'Hanna Instruments', monogram: 'HI', sector: 'Precision Technology', logoUrl: '/assets/clients/hanna-instruments.png', altText: 'Logo Hanna Instruments Vietnam — Độc Mác Design Client', orderIndex: 9, active: true },
  { id: 'gala-royale-le-jardin', name: 'Gala Royale & Le Jardin', monogram: 'GR', sector: 'Events & Hospitality', logoUrl: '/assets/clients/gala-royale-le-jardin.png', altText: 'Logo Gala Royale & Le Jardin — Độc Mác Design Client', orderIndex: 10, active: true },
  { id: 'nong-farm-to-grill', name: 'NONG – Farm to Grill', monogram: 'NF', sector: 'F&B Brand Design', logoUrl: '/assets/clients/nong-farm-to-grill.png', altText: 'Logo NONG Farm to Grill — Độc Mác Design', orderIndex: 11, active: true },
  { id: 'mikenco', name: 'MIKENCO®', monogram: 'MK', sector: 'Luxury Fashion', logoUrl: '/assets/clients/mikenco.png', altText: 'Logo Mikenco — Độc Mác Design', orderIndex: 12, active: true },
  { id: 'the-tailor-bar', name: 'The Tailor', monogram: 'TT', sector: 'Cocktail Bar & Lounge', logoUrl: '/assets/clients/the-tailor-bar.png', altText: 'Logo The Tailor Bar — Độc Mác Design', orderIndex: 13, active: true },
  { id: 'fenice-bar', name: 'Fenice Cuisine & Bar', monogram: 'FB', sector: 'Fine Bar & Space', logoUrl: '/assets/clients/fenice-bar.png', altText: 'Logo Fenice Cuisine & Bar — Độc Mác Design', orderIndex: 14, active: true },
  { id: 'lagoon-bar', name: 'LAGOON', monogram: 'LB', sector: 'Hospitality Bar', logoUrl: '/assets/clients/lagoon-bar.png', altText: 'Logo Lagoon Bar — Độc Mác Design', orderIndex: 15, active: true },
  { id: 'miami-caffe', name: 'Miami Caffé', monogram: 'MC', sector: 'Café & Interior', logoUrl: '/assets/clients/miami-caffe.png', altText: 'Logo Miami Caffé — Độc Mác Design', orderIndex: 16, active: true },
  { id: 'xuyen-tieu-hongkong', name: 'Xuyên Tiêu', monogram: 'XT', sector: 'Hong Kong Hotpot', logoUrl: '/assets/clients/xuyen-tieu-hongkong.png', altText: 'Logo Xuyên Tiêu Lẩu Hongkong — Độc Mác Design', orderIndex: 17, active: true },
  { id: 'zone-your-mind', name: "Z'ONE", monogram: 'ZO', sector: 'F&B Brand Identity', logoUrl: '/assets/clients/zone-your-mind.png', altText: "Logo Z'ONE — Độc Mác Design", orderIndex: 18, active: true },
  { id: 'vuon-nha-gom', name: 'Vườn Nhà Gốm', monogram: 'VG', sector: 'Ceramics & Craft', logoUrl: '/assets/clients/vuon-nha-gom.png', altText: 'Logo Vườn Nhà Gốm — Độc Mác Design', orderIndex: 19, active: true },
  { id: 'anh-ba-tay', name: 'Anh Ba Tây', monogram: 'AB', sector: 'F&B Brand Design', logoUrl: '/assets/clients/anh-ba-tay.png', altText: 'Logo Anh Ba Tây — Độc Mác Design', orderIndex: 20, active: true },
  { id: 'dai-bi-pagoda', name: 'Đại Bi Pagoda', monogram: 'DB', sector: 'Heritage Architecture', logoUrl: '/assets/clients/dai-bi-pagoda.png', altText: 'Logo Đại Bi Pagoda — Độc Mác Design', orderIndex: 21, active: true },
  { id: 'chava-parfum', name: 'CHAVA Parfum de Paris', monogram: 'CV', sector: 'Fragrance & Luxury', logoUrl: '/assets/clients/chava-parfum.png', altText: 'Logo Chava Parfum de Paris — Độc Mác Design', orderIndex: 22, active: true },
  { id: 'dong-gia-enterprise', name: 'Dong Gia Enterprise', monogram: 'DG', sector: 'Ceramics & Déco', logoUrl: '/assets/clients/dong-gia-enterprise.png', altText: 'Logo Dong Gia Enterprise — Độc Mác Design', orderIndex: 23, active: true },
  { id: 'meat-and-meet', name: 'MEAT & MEET', monogram: 'MM', sector: 'Korean BBQ', logoUrl: '/assets/clients/meat-and-meet.png', altText: 'Logo Meat & Meet — Độc Mác Design', orderIndex: 24, active: true },
  { id: 'mori-coffee', name: 'Mori Specialty Coffee', monogram: 'MS', sector: 'Specialty Coffee', logoUrl: '/assets/clients/mori-coffee.png', altText: 'Logo Mori Specialty Coffee — Độc Mác Design', orderIndex: 25, active: true },
  { id: 'phin-xanh', name: 'Phin Xanh', monogram: 'PX', sector: 'Vietnamese Coffee', logoUrl: '/assets/clients/phin-xanh.png', altText: 'Logo Phin Xanh — Độc Mác Design', orderIndex: 26, active: true },
  { id: 'chu-dimsum-house', name: 'Chu Dimsum House', monogram: 'CD', sector: 'Dimsum Restaurant', logoUrl: '/assets/clients/chu-dimsum-house.png', altText: 'Logo Chu Dimsum House — Độc Mác Design', orderIndex: 27, active: true },
  { id: 'dong-tay-bakery', name: 'Đông Tây Bakery', monogram: 'DT', sector: 'Bakery & Coffee', logoUrl: '/assets/clients/dong-tay-bakery.png', altText: 'Logo Đông Tây Bakery & Coffee — Độc Mác Design', orderIndex: 28, active: true },
  { id: 'thuan-viet', name: 'Thuần Việt', monogram: 'TV', sector: 'Heritage Food & Craft', logoUrl: '/assets/clients/thuan-viet.png', altText: 'Logo Thuần Việt — Độc Mác Design', orderIndex: 29, active: true },
  { id: 'saigon-silk', name: 'Sài Gòn Silk', monogram: 'SG', sector: 'Heritage Textile', logoUrl: '/assets/clients/saigon-silk.png', altText: 'Logo Sài Gòn Silk — Độc Mác Design', orderIndex: 30, active: true },
  { id: 'foellie', name: 'Foellie', monogram: 'FL', sector: 'Beauty & Lifestyle', logoUrl: '/assets/clients/foellie.png', altText: 'Logo Foellie — Độc Mác Design', orderIndex: 31, active: true },
  { id: 'vesper', name: 'Vesper', monogram: 'VP', sector: 'Lifestyle Brand', logoUrl: '/assets/clients/vesper.png', altText: 'Logo Vesper — Độc Mác Design', orderIndex: 32, active: true },
  { id: 'tulpa', name: 'TULPA', monogram: 'TP', sector: 'Creative Brand', logoUrl: '/assets/clients/tulpa.png', altText: 'Logo Tulpa — Độc Mác Design', orderIndex: 33, active: true },
  { id: 'bavina', name: 'BAVINA', monogram: 'BV', sector: 'Natural Products', logoUrl: '/assets/clients/bavina.png', altText: 'Logo Bavina — Độc Mác Design', orderIndex: 34, active: true },
  { id: 'sugar-cuisine', name: 'Sugar Cuisine', monogram: 'SC', sector: 'Culinary Studio', logoUrl: '/assets/clients/sugar-cuisine.png', altText: 'Logo Sugar Cuisine — Độc Mác Design', orderIndex: 35, active: true },
  { id: 'cocopalm-resort', name: 'CocoPalm Resort & Spa', monogram: 'CP', sector: 'Resort & Spa', logoUrl: '/assets/clients/cocopalm-resort.png', altText: 'Logo CocoPalm Beach Resort & Spa — Độc Mác Design', orderIndex: 36, active: true },
  { id: 'tu-vien-khanh-an', name: 'Tu Viện Khánh An', monogram: 'KA', sector: 'Cultural Space', logoUrl: '/assets/clients/tu-vien-khanh-an.png', altText: 'Logo Tu Viện Khánh An — Độc Mác Design', orderIndex: 37, active: true },
  { id: 'unis', name: 'uniS', monogram: 'US', sector: 'Enterprise', logoUrl: '/assets/clients/unis.png', altText: 'Logo uniS — Độc Mác Design', orderIndex: 38, active: true },
  { id: 'imed', name: 'iMED', monogram: 'IM', sector: 'Healthcare', logoUrl: '/assets/clients/imed.png', altText: 'Logo iMED — Độc Mác Design', orderIndex: 39, active: true },
  { id: 'vinashisha', name: 'VinaShisha', monogram: 'VS', sector: 'Lounge Brand', logoUrl: '/assets/clients/vinashisha.png', altText: 'Logo VinaShisha — Độc Mác Design', orderIndex: 40, active: true },
  { id: 'tmark', name: 'Tmark', monogram: 'TM', sector: 'E-Commerce', logoUrl: '/assets/clients/tmark.png', altText: 'Logo Tmark.vn — Độc Mác Design', orderIndex: 41, active: true },
  { id: 'thuan-thien-shop', name: 'Thuận Thiên', monogram: 'TT', sector: 'Retail Brand', logoUrl: '/assets/clients/thuan-thien-shop.png', altText: 'Logo Thuận Thiên Shop — Độc Mác Design', orderIndex: 42, active: true },
];

