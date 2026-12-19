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
    image: STUDIO_VISUALS.heroAtelier,
    relatedProjectSlug: 'trau-viet-heritage',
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
    image: STUDIO_VISUALS.craftSketching,
    relatedProjectSlug: 'nong-farm-to-grill',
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
    image: STUDIO_VISUALS.packagingStudy,
    relatedProjectSlug: 'dong-ho-cashew-packaging',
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
    image: STUDIO_VISUALS.dongHoCraft,
    relatedProjectSlug: 'dong-ho-cashew-packaging',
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
    image: STUDIO_VISUALS.lacquerCeramic,
    relatedProjectSlug: 'trau-viet-heritage',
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
    image: STUDIO_VISUALS.interiorWabisabi,
    relatedProjectSlug: 'fenice-lagoon-spaces',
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
    image: STUDIO_VISUALS.heroAtelier,
    relatedProjectSlug: 'mikenco-pavet-retail',
  },
];

// Grounded in verified project names from docmac.design.
// Visual photography marked isSampleVisual: true so studio admins can upload original high-res case study assets via Admin CMS (Section 25 compliance).
export const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: 'trau-viet-heritage',
    slug: 'trau-viet-heritage',
    titleVi: 'Trầu Việt — Bản Sắc Văn Hóa Trầu Cau',
    titleEn: 'Trau Viet — Betel Heritage Identity & Packaging',
    clientName: 'Trầu Việt (Dự án xác thực từ docmac.design)',
    category: 'Branding & Packaging',
    industry: 'Heritage & Cultural Goods',
    style: 'Heritage',
    year: '2024',
    summaryVi:
      'Tái hiện nét đẹp giao tiếp truyền thống “Miếng trầu là đầu câu chuyện” trong ngôn ngữ nhận diện và bao bì quà tặng đương đại.',
    summaryEn:
      'Reinterpreting Vietnam’s timeless betel-leaf hospitality ritual through a disciplined contemporary brand identity and tactile gift packaging system.',
    challengeVi:
      'Làm sao để một biểu tượng văn hóa lâu đời không trở nên cũ kỹ hay nặng tính bảo tàng, mà có thể bước vào đời sống quà tặng cao cấp hiện đại.',
    challengeEn:
      'Translating an iconic Vietnamese cultural motif into an elevated contemporary gifting experience without falling into dated folk clichés.',
    conceptVi:
      'Kết hợp nét vẽ tay lá trầu bản địa, cấu trúc giấy mỹ thuật không tẩy trắng và sắc đỏ son truyền thống cùng dấu ấn niêm phong thủ công.',
    conceptEn:
      'Pairing bespoke hand-drawn botanical linework, unbleached heavy cotton stock, traditional cinnabar red cord, and minimalist blind debossing.',
    deliverables: ['Brand Strategy', 'Visual Identity', 'Hand-drawn Illustration', 'Gift Packaging System'],
    palette: ['#A00000', '#111111', '#F5F2EB', '#596B60'],
    coverImage: STUDIO_VISUALS.packagingStudy,
    isSampleVisual: true,
    status: 'published',
    featured: true,
    orderIndex: 1,
  },
  {
    id: 'dong-ho-cashew-packaging',
    slug: 'dong-ho-cashew-packaging',
    titleVi: 'Bao Bì Hạt Điều Cảm Hứng Tranh Đông Hồ',
    titleEn: 'Dong Ho Folk-Inspired Cashew Packaging',
    clientName: 'Dự án Bao bì & Minh họa Độc Mác',
    category: 'Illustration & Packaging',
    industry: 'Food & Agricultural Craft',
    style: 'Vietnamese Folk Art',
    year: '2024',
    summaryVi:
      'Ứng dụng ngôn ngữ khắc gỗ và bảng màu khoáng chất của tranh dân gian Đông Hồ vào hệ bao bì nông sản đặc sản Việt Nam.',
    summaryEn:
      'Channeling the carved woodblock discipline and natural mineral palette of Dong Ho folk prints into specialty Vietnamese agricultural packaging.',
    challengeVi:
      'Nâng tầm sản phẩm nông sản bản địa trở thành tặng phẩm văn hóa có sức cạnh tranh quốc tế mà vẫn giữ trọn tinh thần mộc mạc.',
    challengeEn:
      'Elevating a native agricultural specialty into an internationally resonant cultural gift while honoring its grounded handmade origins.',
    conceptVi:
      'Từng bức minh họa được vẽ tay lấy cảm hứng từ nét khắc ván gỗ mít và sắc đỏ điều, đen than lá tre, vàng hoa hòe trên chất liệu giấy gần gũi giấy Dó.',
    conceptEn:
      'Original hand-inked illustrations inspired by jackfruit woodblock cuts, printed in cinnabar, bamboo charcoal, and ochre tones on fibrous tactile paper.',
    deliverables: ['Cultural Research', 'Hand-drawn Folk Illustration', 'Structural Packaging', 'Print Supervision'],
    palette: ['#A00000', '#111111', '#E7DFD2', '#B49B70'],
    coverImage: STUDIO_VISUALS.dongHoCraft,
    isSampleVisual: true,
    status: 'published',
    featured: true,
    orderIndex: 2,
  },
  {
    id: 'nong-farm-to-grill',
    slug: 'nong-farm-to-grill',
    titleVi: 'Nong – Farm to Grill',
    titleEn: 'Nong – Farm to Grill Brand & Space',
    clientName: 'Nong – Farm to Grill',
    category: 'Branding & Interior',
    industry: 'F&B & Hospitality',
    style: 'Wabi-Sabi',
    year: '2023',
    summaryVi:
      'Hệ thống nhận diện và không gian ẩm thực nông trại mang tinh thần mộc mạc, tôn vinh nguyên liệu tự nhiên và dấu ấn thủ công.',
    summaryEn:
      'Holistic brand identity and architectural hospitality space celebrating farm-to-fire craft through raw plaster, charred wood, and grounded typography.',
    challengeVi:
      'Đồng bộ trải nghiệm từ biểu tượng thương hiệu, thực đơn in ấn đến không gian kiến trúc ấm cúng, chân thực.',
    challengeEn:
      'Unifying graphic identity, tactile printed menus, and architectural atmosphere into a singular honest dining experience.',
    conceptVi:
      'Ứng dụng triết lý Wabi-Sabi — giữ lại vẻ đẹp tự nhiên của gỗ, đá, ánh sáng xiên và bảng màu đất trung tính điểm xuyết sắc than và đỏ trầm.',
    conceptEn:
      'Guided by Wabi-Sabi restraint—letting natural timber grain, hand-troweled lime walls, and charcoal accents carry emotional warmth.',
    deliverables: ['Brand Identity', 'Menu & Print Collateral', 'Interior Architecture', 'Spatial Signage'],
    palette: ['#111111', '#E7DFD2', '#444444', '#B49B70'],
    coverImage: STUDIO_VISUALS.interiorWabisabi,
    isSampleVisual: true,
    status: 'published',
    featured: true,
    orderIndex: 3,
  },
  {
    id: 'fenice-lagoon-spaces',
    slug: 'fenice-lagoon-spaces',
    titleVi: 'Fenice Bar & Lagoon Bar — Không Gian Đương Đại',
    titleEn: 'Fenice & Lagoon Bar — Contemporary Brand Spaces',
    clientName: 'Fenice Bar / Lagoon Bar',
    category: 'Interior & Brand Space',
    industry: 'Hospitality & Nightlife',
    style: 'Contemporary',
    year: '2023',
    summaryVi:
      'Thiết kế kiến trúc nội thất và ánh sáng cho chuỗi không gian bar & lounge, tạo chiều sâu cảm xúc giữa vật liệu thô mộc và đường nét tinh giản.',
    summaryEn:
      'Atmospheric interior architecture and lighting direction for contemporary bar lounges balancing raw mineral textures with sculptural poise.',
    challengeVi:
      'Kiến tạo không gian giải trí có bản sắc thị giác mạnh mẽ, sang trọng nhưng không phô trương, tối ưu lưu tuyến phục vụ.',
    challengeEn:
      'Crafting memorable evening hospitality spaces with restrained luxury, acoustic comfort, and fluid guest circulation.',
    conceptVi:
      'Đối thoại giữa khối đặc – rỗng, bề mặt đá tối, sơn mài trầm và ánh sáng điểm mang cảm hứng phòng triển lãm đương đại.',
    conceptEn:
      'A dialogue of shadow and sculptural form, combining dark stoneware, lacquer-inspired deep crimson accents, and gallery-grade spotlighting.',
    deliverables: ['Spatial Concept', '3D Interior Design', 'Lighting Direction', 'Construction Supervision'],
    palette: ['#111111', '#A00000', '#444444', '#B49B70'],
    coverImage: STUDIO_VISUALS.lacquerCeramic,
    isSampleVisual: true,
    status: 'published',
    featured: true,
    orderIndex: 4,
  },
  {
    id: 'xom-cai-miami-coffee',
    slug: 'xom-cai-miami-coffee',
    titleVi: 'Xóm Cải Coffee & Miami Caffế',
    titleEn: 'Xom Cai Coffee & Miami Caffe',
    clientName: 'Xóm Cải Coffee / Miami Caffế',
    category: 'Branding & Interior',
    industry: 'Coffee & Beverage',
    style: 'Organic',
    year: '2023',
    summaryVi:
      'Xây dựng bản sắc thương hiệu và không gian quán cà phê giàu chất tự sự bản địa, kết nối ký ức đô thị với thẩm mỹ đương đại.',
    summaryEn:
      'Brand identity and café spatial storytelling intertwining local urban nostalgia with serene contemporary design clarity.',
    challengeVi:
      'Tạo sự khác biệt rõ nét giữa thị trường F&B năng động tại TP. Hồ Chí Minh bằng câu chuyện chân thật và trải nghiệm không gian đáng nhớ.',
    challengeEn:
      'Standing apart in Vietnam’s vibrant café landscape through authentic storytelling and tactile architectural calm.',
    conceptVi:
      'Bảng màu giấy ngà ấm, minh họa nét vẽ tay kể chuyện phố phường cùng vật liệu nội thất gần gũi thời gian.',
    conceptEn:
      'Warm ivory plaster palettes, hand-inked neighborhood illustrations, and furniture pieces that patina gracefully over time.',
    deliverables: ['Brand Naming & Story', 'Identity & Cup Packaging', 'Interior Design', 'Signage System'],
    palette: ['#F5F2EB', '#111111', '#596B60', '#B49B70'],
    coverImage: STUDIO_VISUALS.heroAtelier,
    isSampleVisual: true,
    status: 'published',
    featured: true,
    orderIndex: 5,
  },
  {
    id: 'mikenco-pavet-retail',
    slug: 'mikenco-pavet-retail',
    titleVi: 'Mikenco & Pavet Local Fashion — Không Gian Thời Trang',
    titleEn: 'Mikenco & Pavet — Commercial Fashion Spaces',
    clientName: 'Mikenco / Pavet Local Fashion',
    category: 'Interior & Brand Space',
    industry: 'Fashion & Retail',
    style: 'Minimalism',
    year: '2024',
    summaryVi:
      'Thiết kế và thi công không gian thương mại, showroom và văn phòng sáng tạo cho các thương hiệu thời trang nội địa cá tính.',
    summaryEn:
      'Flagship retail interiors and creative office environments designed for expressive Vietnamese local fashion brands.',
    challengeVi:
      'Biến không gian bán lẻ thành điểm chạm trưng bày sản phẩm như những tác phẩm nghệ thuật có tính nhận diện cao.',
    challengeEn:
      'Transforming commercial retail floorplates into gallery-like brand stages that amplify garment craft and identity.',
    conceptVi:
      'Lưới không gian hình học sắc nét, tương phản trắng – đen carbon cùng điểm nhấn vật liệu thủ công và ánh sáng định hướng.',
    conceptEn:
      'Crisp geometric display grids, high-contrast carbon and alabaster planes, and curated focal lighting.',
    deliverables: ['Retail Concept', 'Exhibition Fixtures', 'Interior Construction', 'Brand Space Guidelines'],
    palette: ['#111111', '#FFFFFF', '#A00000', '#444444'],
    coverImage: STUDIO_VISUALS.craftSketching,
    isSampleVisual: true,
    status: 'published',
    featured: true,
    orderIndex: 6,
  },
];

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
    imageUrl: STUDIO_VISUALS.dongHoCraft,
    copyrightNote: 'Tư liệu nghiên cứu mỹ thuật — DOCMAC Art Library (Ảnh minh họa nghiên cứu chất liệu).',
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
    palette: ['#A00000', '#111111', '#B49B70', '#444444'],
    imageUrl: STUDIO_VISUALS.lacquerCeramic,
    copyrightNote: 'Tư liệu nghiên cứu mỹ thuật — DOCMAC Art Library.',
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
    imageUrl: STUDIO_VISUALS.craftSketching,
    copyrightNote: 'Tư liệu nghiên cứu mỹ thuật — DOCMAC Art Library.',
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
    palette: ['#F5F2EB', '#E7DFD2', '#B49B70', '#444444'],
    imageUrl: STUDIO_VISUALS.interiorWabisabi,
    copyrightNote: 'Tư liệu nghiên cứu mỹ thuật — DOCMAC Art Library.',
  },
  {
    id: 'hoa-van-cung-dinh-va-chu-viet',
    slug: 'hoa-van-cung-dinh-va-chu-viet',
    accessionNo: 'DM-ARC-005',
    titleVi: 'Hoa Văn Cung Đình & Typography Việt Nam',
    titleEn: 'Imperial Motifs & Vietnamese Typography',
    category: 'Typography Việt Nam',
    period: 'Triều Lý – Nguyễn đến Đương đại',
    region: 'Huế & Toàn quốc',
    medium: 'Chạm khắc gỗ, đồ án mây cuốn, nghệ thuật chữ có dấu tiếng Việt',
    descriptionVi:
      'Hệ thống dấu thanh điệu tiếng Việt tạo nên nhịp điệu thị giác đặc biệt mà không ngôn ngữ nào khác có được. Khi kết hợp cùng kỷ luật bố cục của hoa văn cổ truyền, typography Việt trở thành yếu tố tạo hình quyền lực.',
    descriptionEn:
      'Vietnamese diacritics create an unmistakable architectural rhythm. When harmonized with the geometric discipline of historic motifs, Vietnamese typography becomes a signature sculptural asset.',
    symbolismVi:
      'Khẳng định niềm tự hào ngôn ngữ mẹ đẻ và tư duy thiết kế bản địa sánh ngang chuẩn mực quốc tế.',
    symbolismEn:
      'Affirms linguistic pride and elevates native Vietnamese craft to international editorial standards.',
    contemporaryAppVi:
      'Xây dựng hệ thống kiểu chữ có dấu cân đối, sắc nét cho tiêu đề editorial, biển hiệu kiến trúc và hệ thống nhận diện song ngữ Việt – Anh.',
    contemporaryAppEn:
      'Shapes crisp diacritic balancing across bilingual display headlines, architectural wayfinding, and brand monographs.',
    palette: ['#111111', '#A00000', '#FFFFFF', '#B49B70'],
    imageUrl: STUDIO_VISUALS.heroAtelier,
    copyrightNote: 'Tư liệu nghiên cứu mỹ thuật — DOCMAC Art Library.',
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

// Verified client roster pulled directly from official docmac.design portfolio projects.
// Because docmac.design publishes full case-study boards rather than separate transparent SVG logos,
// each brand renders as a refined monochrome typographic wordmark until admins upload official SVG/PNG marks in /admin.
export const INITIAL_CLIENT_LOGOS: ClientLogoItem[] = [
  { id: 'trau-viet', name: 'TRẦU VIỆT', monogram: 'TV', sector: 'Heritage & Gifting', wordmarkStyle: 'serif', altText: 'Logo Trầu Việt — Độc Mác Design', orderIndex: 1, active: true },
  { id: 'nong-farm-to-grill', name: 'NONG', monogram: 'NF', sector: 'Farm to Grill', wordmarkStyle: 'wide', altText: 'Logo Nong – Farm to Grill — Độc Mác Design', orderIndex: 2, active: true },
  { id: 'fenice-bar', name: 'Fenice Bar', monogram: 'FB', sector: 'Lounge & Bar', wordmarkStyle: 'italic', altText: 'Logo Fenice Bar — Độc Mác Design', orderIndex: 3, active: true },
  { id: 'lagoon-bar', name: 'LAGOON', monogram: 'LB', sector: 'Hospitality Bar', wordmarkStyle: 'wide', altText: 'Logo Lagoon Bar — Độc Mác Design', orderIndex: 4, active: true },
  { id: 'xuyen-tieu-hongkong', name: 'Xuyên Tiêu HK', monogram: 'XT', sector: 'F&B Brand', wordmarkStyle: 'serif', altText: 'Logo Xuyen Tieu Hongkong — Độc Mác Design', orderIndex: 5, active: true },
  { id: 'yen-sao-nguyet-kim', name: 'Nguyệt Kim', monogram: 'NK', sector: 'Bird’s Nest', wordmarkStyle: 'italic', altText: 'Logo Yến Sào Nguyệt Kim — Độc Mác Design', orderIndex: 6, active: true },
  { id: 'mochi-restaurant', name: 'MOCHI', monogram: 'MR', sector: 'Restaurant', wordmarkStyle: 'bold', altText: 'Logo Mochi Restaurant — Độc Mác Design', orderIndex: 7, active: true },
  { id: 'miami-caffe', name: 'Miami Caffé', monogram: 'MC', sector: 'Café & Space', wordmarkStyle: 'serif', altText: 'Logo Miami Caffé — Độc Mác Design', orderIndex: 8, active: true },
  { id: 'xom-cai-coffee', name: 'XÓM CẢI', monogram: 'XC', sector: 'Coffee House', wordmarkStyle: 'mono', altText: 'Logo Xóm Cải Coffee — Độc Mác Design', orderIndex: 9, active: true },
  { id: 'away-coffee', name: 'AWAY', monogram: 'AW', sector: 'Coffee & Interior', wordmarkStyle: 'wide', altText: 'Logo Away Coffee — Độc Mác Design', orderIndex: 10, active: true },
  { id: 'mikenco', name: 'MIKENCO', monogram: 'MK', sector: 'Local Fashion', wordmarkStyle: 'bold', altText: 'Logo Mikenco — Độc Mác Design', orderIndex: 11, active: true },
  { id: 'pavet-fashion', name: 'PAVET', monogram: 'PV', sector: 'Fashion Brand', wordmarkStyle: 'wide', altText: 'Logo Pavet Local Fashion — Độc Mác Design', orderIndex: 12, active: true },
  { id: 'cubic-architecture', name: 'CUBIC', monogram: 'CB', sector: 'Architecture', wordmarkStyle: 'mono', altText: 'Logo Cubic Architecture — Độc Mác Design', orderIndex: 13, active: true },
  { id: 'startek-co', name: 'STARTEK', monogram: 'ST', sector: 'Technology', wordmarkStyle: 'bold', altText: 'Logo Startek Co. — Độc Mác Design', orderIndex: 14, active: true },
  { id: 'viewhome-realestate', name: 'ViewHome', monogram: 'VH', sector: 'Real Estate', wordmarkStyle: 'serif', altText: 'Logo ViewHome RealEstate — Độc Mác Design', orderIndex: 15, active: true },
  { id: 'the-tailor-bar', name: 'The Tailor', monogram: 'TT', sector: 'Cocktail Bar', wordmarkStyle: 'italic', altText: 'Logo The Tailor Bar — Độc Mác Design', orderIndex: 16, active: true },
];
