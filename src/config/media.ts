export type MediaSlotKind = 'image' | 'video' | 'art';
export type ArtVariant =
  | 'arch-field'
  | 'brick-course'
  | 'villa-elevation'
  | 'blueprint-grid'
  | 'lattice'
  | 'plan';

export interface MediaSlotConfig {
  id: string;
  section: string;
  aspectRatio: string; // CSS aspect ratio e.g. '4/5', '16/10', '16/9', '4/3'
  kind: MediaSlotKind;
  src?: string;
  poster?: string;
  altEn: string;
  altAr: string;
  artFallback: ArtVariant;
  priority?: boolean;
}

export const MEDIA_SLOTS: Record<string, MediaSlotConfig> = {
  'home-hero-arch': {
    id: 'home-hero-arch',
    section: 'Home / Pinned Hero',
    aspectRatio: '4/5',
    kind: 'image',
    src: '/images/hero/aqar-land-hero.jpg',
    altEn: 'Contemporary residential villa exterior representative of Abu Dhabi contracting works',
    altAr: 'واجهة فيلا سكنية معاصرة تعبّر عن أعمال المقاولات في أبوظبي',
    artFallback: 'arch-field',
    priority: true,
  },
  'home-intro-art': {
    id: 'home-intro-art',
    section: 'Home / Editorial Intro',
    aspectRatio: '16/10',
    kind: 'art',
    altEn: 'Architectural elevation drawing study on dark ink background',
    altAr: 'رسم معماري لقطاع فيلا على خلفية داكنة',
    artFallback: 'villa-elevation',
  },
  'home-pillar-property': {
    id: 'home-pillar-property',
    section: 'Home / Pinned Pillars (01)',
    aspectRatio: '4/3',
    kind: 'art',
    altEn: 'Layered architectural arch composition representing property management',
    altAr: 'تكوين معماري بأقواس يمثّل إدارة العقارات',
    artFallback: 'arch-field',
  },
  'home-pillar-construction': {
    id: 'home-pillar-construction',
    section: 'Home / Pinned Pillars (02)',
    aspectRatio: '4/3',
    kind: 'image',
    src: '/images/services/general-contracting.jpg',
    altEn: 'Civil construction and reinforced concrete framing works',
    altAr: 'أعمال البناء المدني والهياكل الخرسانية المسلحة',
    artFallback: 'brick-course',
  },
  'home-pillar-maintenance': {
    id: 'home-pillar-maintenance',
    section: 'Home / Pinned Pillars (03)',
    aspectRatio: '4/3',
    kind: 'image',
    src: '/images/services/building-maintenance.jpg',
    altEn: 'Scheduled building maintenance and MEP systems inspection',
    altAr: 'صيانة دورية للمباني وفحص الأنظمة الكهروميكانيكية',
    artFallback: 'blueprint-grid',
  },
  'service-general-contracting': {
    id: 'service-general-contracting',
    section: 'Services & Home Hover List / General Contracting',
    aspectRatio: '4/3',
    kind: 'image',
    src: '/images/services/general-contracting.jpg',
    altEn: 'General contracting structural works in Abu Dhabi',
    altAr: 'أعمال المقاولات العامة والهياكل الإنشائية في أبوظبي',
    artFallback: 'brick-course',
  },
  'service-building-maintenance': {
    id: 'service-building-maintenance',
    section: 'Services & Home Hover List / Building Maintenance',
    aspectRatio: '4/3',
    kind: 'image',
    src: '/images/services/building-maintenance.jpg',
    altEn: 'HVAC, electrical, and plumbing preventive maintenance',
    altAr: 'صيانة وقائية لأنظمة التكييف والكهرباء والسباكة',
    artFallback: 'blueprint-grid',
  },
  'service-support-services': {
    id: 'service-support-services',
    section: 'Services & Home Hover List / Support Services',
    aspectRatio: '4/3',
    kind: 'image',
    src: '/images/services/support-services.jpg',
    altEn: 'Site logistics coordination and technical field support',
    altAr: 'تنسيق لوجستيات الموقع والدعم الفني الميداني',
    artFallback: 'lattice',
  },
  'service-project-management': {
    id: 'service-project-management',
    section: 'Services & Home Hover List / Project Management',
    aspectRatio: '4/3',
    kind: 'image',
    src: '/images/services/project-management.jpg',
    altEn: 'Construction scheduling, cost oversight, and site coordination',
    altAr: 'إدارة الجداول الزمنية وضبط التكاليف وتنسيق الموقع',
    artFallback: 'plan',
  },
  'service-design-structural': {
    id: 'service-design-structural',
    section: 'Services & Home Hover List / Design & Structural Analysis',
    aspectRatio: '4/3',
    kind: 'image',
    src: '/images/services/design-structural.jpg',
    altEn: 'Structural drawings and engineering review plans',
    altAr: 'مخططات إنشائية ومراجعة هندسية للتصاميم',
    artFallback: 'blueprint-grid',
  },
  'service-project-execution': {
    id: 'service-project-execution',
    section: 'Services & Home Hover List / Project Execution',
    aspectRatio: '4/3',
    kind: 'image',
    src: '/images/services/project-execution.jpg',
    altEn: 'Direct on-site supervision during active building execution',
    altAr: 'إشراف ميداني مباشر أثناء تنفيذ الأعمال الإنشائية',
    artFallback: 'villa-elevation',
  },
  'project-card-01': {
    id: 'project-card-01',
    section: 'Projects & Home / Villa Card 01',
    aspectRatio: '4/3',
    kind: 'image',
    src: '/images/projects/aqar-land-villa-01.jpg',
    altEn: 'Representative residential villa exterior image (two storeys with annex)',
    altAr: 'صورة تمثيلية لواجهة فيلا سكنية من طابقين مع ملحق خدمات',
    artFallback: 'villa-elevation',
  },
  'project-card-02': {
    id: 'project-card-02',
    section: 'Projects & Home / Villa Card 02',
    aspectRatio: '4/3',
    kind: 'image',
    src: '/images/projects/aqar-land-villa-02.jpg',
    altEn: 'Representative residential villa image (main building with utility room and fence)',
    altAr: 'صورة تمثيلية لفيلا سكنية تضم المبنى الرئيسي وغرفة مرافق وسور',
    artFallback: 'arch-field',
  },
  'project-card-03': {
    id: 'project-card-03',
    section: 'Projects & Home / Villa Card 03',
    aspectRatio: '4/3',
    kind: 'image',
    src: '/images/projects/aqar-land-villa-03.jpg',
    altEn: 'Representative residential villa compound exterior image',
    altAr: 'صورة تمثيلية لمجمع فيلا سكنية مع مرافق خارجية',
    artFallback: 'brick-course',
  },
  'project-card-04': {
    id: 'project-card-04',
    section: 'Projects / Villa Card 04',
    aspectRatio: '4/3',
    kind: 'image',
    src: '/images/projects/aqar-land-villa-04.jpg',
    altEn: 'Representative interior remodeling and landscaped courtyard image',
    altAr: 'صورة تمثيلية لأعمال إعادة تصميم داخلية وتنسيق حدائق',
    artFallback: 'plan',
  },
  'project-card-05': {
    id: 'project-card-05',
    section: 'Projects / Villa Card 05',
    aspectRatio: '4/3',
    kind: 'image',
    src: '/images/projects/aqar-land-villa-05.jpg',
    altEn: 'Representative villa elevation with external guest majlis image',
    altAr: 'صورة تمثيلية لواجهة فيلا سكنية مع مجلس خارجي',
    artFallback: 'lattice',
  },
  'project-card-06': {
    id: 'project-card-06',
    section: 'Projects / Villa Card 06',
    aspectRatio: '4/3',
    kind: 'image',
    src: '/images/projects/aqar-land-villa-06.jpg',
    altEn: 'Representative residential villa exterior with perimeter masonry wall',
    altAr: 'صورة تمثيلية لفيلا سكنية مع جدار خارجي محيط',
    artFallback: 'blueprint-grid',
  },
  'project-card-07': {
    id: 'project-card-07',
    section: 'Projects / Villa Card 07',
    aspectRatio: '4/3',
    kind: 'image',
    src: '/images/projects/aqar-land-villa-07.jpg',
    altEn: 'Representative residential compound exterior with service buildings',
    altAr: 'صورة تمثيلية لمجمع فيلا سكنية مع مبانٍ خدمية',
    artFallback: 'villa-elevation',
  },
  'project-card-08': {
    id: 'project-card-08',
    section: 'Projects / Villa Card 08',
    aspectRatio: '4/3',
    kind: 'image',
    src: '/images/projects/aqar-land-villa-08.jpg',
    altEn: 'Representative two-storey residential villa image',
    altAr: 'صورة تمثيلية لفيلا سكنية من طابقين',
    artFallback: 'arch-field',
  },
  'about-hq-arch': {
    id: 'about-hq-arch',
    section: 'About / Corporate Identity Arch',
    aspectRatio: '4/5',
    kind: 'image',
    src: '/images/about/about-hq.jpg',
    altEn: 'Abu Dhabi commercial skyline representing regional contracting operations',
    altAr: 'معالم عمرانية في أبوظبي تعبّر عن نطاق أعمال المقاولات المحلية',
    artFallback: 'arch-field',
  },
  'quality-supervision': {
    id: 'quality-supervision',
    section: 'Quality / Site Supervision & Safety',
    aspectRatio: '16/10',
    kind: 'image',
    src: '/images/quality/site-supervision.jpg',
    altEn: 'Site supervision inspection checking build quality and safety compliance',
    altAr: 'إشراف ميداني لمراجعة جودة التنفيذ والالتزام بإرشادات السلامة',
    artFallback: 'plan',
  },
  'closing-art': {
    id: 'closing-art',
    section: 'Global / Closing Band Decorative Art',
    aspectRatio: '4/5',
    kind: 'art',
    altEn: 'Running-bond terracotta masonry pattern',
    altAr: 'تكوين هندسي مستوحى من رصّ الطوب',
    artFallback: 'brick-course',
  },
};

export function getMediaSlot(id: string): MediaSlotConfig {
  return (
    MEDIA_SLOTS[id] ?? {
      id,
      section: 'Fallback',
      aspectRatio: '4/3',
      kind: 'art',
      altEn: 'Architectural graphic composition',
      altAr: 'تكوين معماري هندسي',
      artFallback: 'arch-field',
    }
  );
}
