export type Locale = 'en' | 'ar';

export interface BusinessPillar {
  id: string;
  anchorId: string;
  number: string;
  titleEn: string;
  titleAr: string;
  summaryEn: string;
  summaryAr: string;
  highlightsEn: string[];
  highlightsAr: string[];
  disciplineIds: string[];
}

export interface DisciplineRecord {
  id: string;
  anchorId: string;
  slug: string;
  number: string;
  pillarId: BusinessPillar['id'];
  titleEn: string;
  titleAr: string;
  shortDescEn: string;
  shortDescAr: string;
  fullDescEn: string;
  fullDescAr: string;
  featuresEn: string[];
  featuresAr: string[];
  imageUrl: string;
  altEn: string;
  altAr: string;
}

export const OWNERSHIP_STATEMENT = {
  eyebrowEn: '100% Emirati-owned',
  eyebrowAr: 'ملكية إماراتية 100%',
  headingEn: 'Owned and led by UAE nationals in Abu Dhabi',
  headingAr: 'مؤسسة إماراتية مملوكة وتُدار بكوادر وطنية في أبوظبي',
  bodyEn:
    'Aqar Land is 100% Emirati-owned, fully owned by UAE citizens, with all senior management positions held by UAE nationals. Our leadership brings deep familiarity with local standards, municipal regulations, and building practices across Abu Dhabi and the UAE, balancing cost-effectiveness, operational efficiency, and quality within agreed timelines and budgets.',
  bodyAr:
    'تعود ملكية عقار لاند بنسبة 100% لمواطني دولة الإمارات العربية المتحدة، مع تولي الكوادر الوطنية لجميع المناصب الإدارية العليا. يجمع فريق القيادة بين المعرفة العميقة بالمعايير واللوائح المحلية في أبوظبي والقدرة على تحقيق التوازن بين فعالية التكلفة والكفاءة والجودة ضمن الجداول الزمنية والميزانيات المتفق عليها.',
};

export const VISION_STATEMENT = {
  en: 'To be a leading name in property management and construction across the UAE, building properties that endure as a lasting legacy.',
  ar: 'أن نكون اسماً رائداً في إدارة العقارات والبناء في دولة الإمارات العربية المتحدة، وأن نبني عقارات تبقى إرثاً مستداماً.',
};

export const MISSION_STATEMENT = {
  en: 'To deliver reliable contracting, property management, project management, and general maintenance services while balancing cost-effectiveness, efficiency, quality, and agreed timelines.',
  ar: 'تقديم خدمات موثوقة في المقاولات وإدارة العقارات وإدارة المشاريع والصيانة العامة مع الموازنة بين فعالية التكلفة والكفاءة والجودة والالتزام بالمواعيد المتفق عليها.',
};

export const PILLARS: BusinessPillar[] = [
  {
    id: 'property-management',
    anchorId: 'pillar-property-management',
    number: '01',
    titleEn: 'Property Management',
    titleAr: 'إدارة العقارات',
    summaryEn:
      'Full-service residential and commercial property oversight focused on reliable operations, transparent monthly reporting, and long-term asset value.',
    summaryAr:
      'إدارة متكاملة للعقارات السكنية والتجارية تركز على انتظام التشغيل والتقارير الشهرية الواضحة والحفاظ على قيمة الأصول العقارية وتنميتها.',
    highlightsEn: [
      'Full-service care covering tenant relations and rent collection',
      'Clear monthly financial and operational reporting',
      'Targeted strategies that protect and raise property value across residential and commercial assets',
    ],
    highlightsAr: [
      'رعاية شاملة تشمل علاقات المستأجرين وتحصيل الإيجارات',
      'تقارير شهرية واضحة ومنتظمة لمالكي العقارات',
      'خطط عملية للحفاظ على قيمة العقار ورفع عوائده في القطاعات السكنية والتجارية',
    ],
    disciplineIds: [],
  },
  {
    id: 'construction-contracting',
    anchorId: 'pillar-construction-contracting',
    number: '02',
    titleEn: 'Construction and Contracting',
    titleAr: 'البناء والمقاولات',
    summaryEn:
      'Construction of villas and commercial buildings and renovation of ageing structures, delivered with strict quality control from structural review through site handover.',
    summaryAr:
      'بناء الفلل السكنية والمباني التجارية وتجديد المباني القائمة وفق ضوابط جودة صارمة من مرحلة المراجعة الإنشائية وحتى التسليم.',
    highlightsEn: [
      'New construction of residential villas and commercial buildings',
      'Renovation and structural upgrading of ageing buildings',
      'Integrated delivery uniting design review, project management, site logistics, and construction execution',
    ],
    highlightsAr: [
      'تشييد الفلل السكنية والمباني التجارية',
      'تجديد وإعادة تأهيل المباني والمنشآت القائمة',
      'إدارة متكاملة تشمل مراجعة التصاميم ولوجستيات الموقع والإشراف والتسليم',
    ],
    disciplineIds: [
      'general-contracting',
      'design-structural-analysis',
      'project-management',
      'project-execution',
      'support-services',
    ],
  },
  {
    id: 'general-maintenance',
    anchorId: 'pillar-general-maintenance',
    number: '03',
    titleEn: 'General Maintenance',
    titleAr: 'الصيانة العامة',
    summaryEn:
      'Rapid technical response, proactive maintenance schedules, and regular structural inspections that keep residential and commercial buildings operating dependably.',
    summaryAr:
      'استجابة فنية سريعة، وجداول صيانة وقائية، وفحوصات إنشائية دورية تحافظ على جاهزية وكفاءة المباني السكنية والتجارية.',
    highlightsEn: [
      'Rapid response across HVAC, electrical, plumbing, and drainage systems',
      'Proactive scheduled maintenance to prevent unplanned downtime',
      'Routine structural inspections and targeted building repairs',
    ],
    highlightsAr: [
      'استجابة سريعة لأعطال التكييف والكهرباء والسباكة والصرف الصحي',
      'برامج صيانة وقائية مجدولة للحد من الأعطال والتوقفات',
      'فحوصات إنشائية دورية وإصلاحات عامة للمباني',
    ],
    disciplineIds: ['building-maintenance'],
  },
];

// Preserves every existing discipline text and legacy anchor id (#01-general-contracting .. #06-project-execution)
export const DISCIPLINES: DisciplineRecord[] = [
  {
    id: 'general-contracting',
    anchorId: '01-general-contracting',
    slug: 'general-contracting',
    number: '01',
    pillarId: 'construction-contracting',
    titleEn: 'General Contracting',
    titleAr: 'المقاولات العامة',
    shortDescEn: 'Turnkey contracting and civil construction for residential and commercial structures.',
    shortDescAr: 'حلول مقاولات شاملة وبناء مدني للمشاريع السكنية والتجارية.',
    fullDescEn:
      'Aqar Land delivers turnkey general contracting works with adherence to approved specifications, structural durability, and agreed project schedules. We manage civil works from foundation to final structural delivery.',
    fullDescAr:
      'تنفذ عقار لاند أعمال المقاولات العامة المتكاملة مع الالتزام بالمواصفات المعتمدة والمتانة الإنشائية والجداول الزمنية. ندير الأعمال المدنية من الأساسات وحتى التسليم الإنشائي النهائي.',
    featuresEn: [
      'Residential villa and building construction',
      'Commercial building general contracting',
      'Civil earthworks and reinforced concrete structures',
      'Exterior and interior finishing works',
    ],
    featuresAr: [
      'تشييد الفلل السكنية والمباني',
      'المقاولات العامة للمباني التجارية',
      'الأعمال المدنية والهياكل الخرسانية المسلحة',
      'أعمال التشطيبات الخارجية والداخلية',
    ],
    imageUrl: '/images/services/general-contracting.jpg',
    altEn: 'Reinforced concrete and civil general contracting site works managed by Aqar Land',
    altAr: 'أعمال المقاولات العامة والهياكل الخرسانية في موقع تنفذه عقار لاند',
  },
  {
    id: 'building-maintenance',
    anchorId: '02-building-maintenance',
    slug: 'building-maintenance',
    number: '02',
    pillarId: 'general-maintenance',
    titleEn: 'Building Maintenance',
    titleAr: 'صيانة المباني',
    shortDescEn: 'Comprehensive building upkeep, preventative maintenance, and MEP facility support.',
    shortDescAr: 'خدمات صيانة دورية للمباني، صيانة وقائية، ودعم كهروميكانيكي للمرافق.',
    fullDescEn:
      'Our general maintenance division provides ongoing upkeep to preserve the condition and operation of built properties through scheduled maintenance programs and rapid repair response.',
    fullDescAr:
      'يقدم قسم الصيانة العامة لدينا خدمات الرعاية الدورية للحفاظ على سلامة وكفاءة تشغيل العقارات والمنشآت من خلال أعمال الصيانة المجدولة والاستجابة السريعة للإصلاحات.',
    featuresEn: [
      'Air conditioning and ventilation system upkeep',
      'Electrical systems and lighting maintenance',
      'Plumbing networks and sanitary drainage maintenance',
      'Structural inspections and general building repairs',
    ],
    featuresAr: [
      'صيانة أنظمة التكييف والتهوية',
      'صيانة التمديدات واللوحات والشبكات الكهربائية',
      'صيانة شبكات السباكة وإمدادات المياه والصرف الصحي',
      'الفحص الدوري للمباني وأعمال الترميم العامة',
    ],
    imageUrl: '/images/services/building-maintenance.jpg',
    altEn: 'Technical inspection and preventive HVAC, electrical, and plumbing maintenance',
    altAr: 'فحص فني وأعمال صيانة وقائية لأنظمة التكييف والكهرباء والسباكة',
  },
  {
    id: 'support-services',
    anchorId: '03-support-services',
    slug: 'support-services',
    number: '03',
    pillarId: 'construction-contracting',
    titleEn: 'Support Services',
    titleAr: 'خدمات الدعم والمساندة',
    shortDescEn: 'Operational support, site logistics coordination, and technical assistance.',
    shortDescAr: 'خدمات الدعم التشغيلي، تنسيق لوجستيات الموقع، والمساندة الفنية للمشاريع.',
    fullDescEn:
      'Aqar Land provides operational and technical site support to keep active construction sites organized and supplied across every project stage.',
    fullDescAr:
      'توفر عقار لاند خدمات الدعم التشغيلي والمساندة الفنية لتسهيل سير العمل في المواقع الإنشائية وضمان استمرارية تنفيذ المشاريع.',
    featuresEn: [
      'Site logistics and material movement coordination',
      'Technical site support for ongoing projects',
      'Workforce assistance and operational staging',
      'General on-site coordination and project support',
    ],
    featuresAr: [
      'تنسيق اللوجستيات وحركة المواد داخل الموقع',
      'المساندة الفنية للمشاريع القائمة',
      'دعم الكوادر الميدانية وتجهيز مواقع العمل',
      'التنسيق الميداني العام ودعم متطلبات المشروع',
    ],
    imageUrl: '/images/services/support-services.jpg',
    altEn: 'On-site logistics coordination and technical support operations for construction projects',
    altAr: 'تنسيق لوجستيات الموقع والمساندة الفنية للمشاريع الإنشائية',
  },
  {
    id: 'project-management',
    anchorId: '04-project-management',
    slug: 'project-management',
    number: '04',
    pillarId: 'construction-contracting',
    titleEn: 'Project Management',
    titleAr: 'إدارة المشاريع',
    shortDescEn: 'Structured construction supervision, schedule tracking, and stakeholder coordination.',
    shortDescAr: 'إشراف هندسي ميداني، متابعة الجداول الزمنية، وتنسيق مستمر مع أصحاب المصلحة.',
    fullDescEn:
      'Our project management team oversees all construction phases, maintaining budget discipline, timeline tracking, and transparent client reporting.',
    fullDescAr:
      'توفر خدمة إدارة المشاريع لدينا إشرافاً منظماً عبر كافة مراحل البناء، مع التركيز على ضبط التكاليف والالتزام بالجدول الزمني والتواصل الواضح مع العملاء.',
    featuresEn: [
      'Construction timeline and milestone management',
      'Cost planning and resource tracking',
      'Site supervision and quality checks',
      'Client progress reporting and communication',
    ],
    featuresAr: [
      'إدارة الجداول الزمنية ومراحل الإنجاز',
      'متابعة التكاليف وتنسيق الموارد',
      'الإشراف الميداني ومراجعة جودة الأعمال',
      'تقارير دورية للعملاء عن تقدم العمل',
    ],
    imageUrl: '/images/services/project-management.jpg',
    altEn: 'Project management review of construction schedules, budgets, and site coordination',
    altAr: 'مراجعة إدارة المشاريع للجداول الزمنية والميزانيات والتنسيق الميداني',
  },
  {
    id: 'design-structural-analysis',
    anchorId: '05-design-structural-analysis',
    slug: 'design-structural-analysis',
    number: '05',
    pillarId: 'construction-contracting',
    titleEn: 'Design & Structural Analysis',
    titleAr: 'التصميم والتحليل الإنشائي',
    shortDescEn: 'Structural evaluations, engineering reviews, and coordination for resilient building frameworks.',
    shortDescAr: 'تقييمات إنشائية، مراجعات هندسية، وتنسيق لضمان متانة الهياكل الخرسانية والمباني.',
    fullDescEn:
      'Aqar Land conducts structural analysis and design coordination to ensure every structural element meets approved UAE engineering codes and local municipal standards.',
    fullDescAr:
      'تقدم عقار لاند التحليل الإنشائي والتنسيق الهندسي لضمان تصميم كافة العناصر الإنشائية بأمان ومطابقتها للمواصفات الهندسية المعتمدة واللوائح المحلية.',
    featuresEn: [
      'Structural design and engineering evaluation',
      'Review of structural alterations and additions',
      'Coordination between architectural drawings and structural plans',
      'Practical engineering solutions for structural durability',
    ],
    featuresAr: [
      'التصميم الإنشائي والتقييم الهندسي',
      'مراجعة التعديلات والإضافات الإنشائية',
      'التنسيق بين المخططات المعمارية والإنشائية',
      'حلول هندسية عملية لضمان المتانة الإنشائية',
    ],
    imageUrl: '/images/services/design-structural.jpg',
    altEn: 'Architectural drawings and structural engineering evaluation plans',
    altAr: 'مخططات معمارية ومراجعة هندسية للتحليل الإنشائي',
  },
  {
    id: 'project-execution',
    anchorId: '06-project-execution',
    slug: 'project-execution',
    number: '06',
    pillarId: 'construction-contracting',
    titleEn: 'Project Execution',
    titleAr: 'تنفيذ المشاريع',
    shortDescEn: 'Direct on-site construction delivery, reliable workmanship, and organized handover.',
    shortDescAr: 'تنفيذ ميداني مباشر للأعمال، جودة في البناء، وتسليم منظم للمشاريع.',
    fullDescEn:
      'Our site teams execute construction works with attention to detail and strict adherence to approved engineering drawings, quality benchmarks, and safety guidelines.',
    fullDescAr:
      'تنفذ فرقنا الميدانية أعمال البناء بعناية والتزام تام بالمخططات الهندسية والمواصفات المعتمدة ومؤشرات الجودة وإرشادات السلامة.',
    featuresEn: [
      'Direct on-site construction supervision',
      'Execution according to approved drawings',
      'Quality review at every construction milestone',
      'Structured site delivery and project handover',
    ],
    featuresAr: [
      'إشراف ميداني مباشر على أعمال البناء',
      'التنفيذ وفق المخططات المعتمدة',
      'مراجعة الجودة في كل مرحلة من مراحل التنفيذ',
      'إنهاء الأعمال والتسليم المنظم للمشروع',
    ],
    imageUrl: '/images/services/project-execution.jpg',
    altEn: 'On-site project execution and supervision during active building works',
    altAr: 'تنفيذ وإشراف ميداني مباشر أثناء الأعمال الإنشائية في الموقع',
  },
];

export const PROCESS_STEPS = [
  {
    num: '01',
    titleEn: 'Design & Structural Analysis',
    titleAr: 'التصميم والتحليل الإنشائي',
    descEn:
      'Review architectural plans, verify structural calculations, and align specifications with local Abu Dhabi regulations before site work starts.',
    descAr:
      'مراجعة المخططات المعمارية، والتحقق من الحسابات الإنشائية، ومطابقة المواصفات مع اللوائح والمعايير المحلية في أبوظبي قبل بدء العمل.',
  },
  {
    num: '02',
    titleEn: 'Project Execution Planning',
    titleAr: 'تخطيط وتنسيق التنفيذ',
    descEn:
      'Establish realistic budgets, milestone schedules, procurement sequencing, and site coordination with transparent client reporting.',
    descAr:
      'إعداد الميزانيات الواقعية والجداول الزمنية ومراحل التوريد وتنسيق الموقع مع تقارير متابعة واضحة للعميل.',
  },
  {
    num: '03',
    titleEn: 'Construction Start',
    titleAr: 'بدء التنفيذ الإنشائي',
    descEn:
      'Mobilize on site in line with approved standards, sound building practices, quality benchmarks, safety protocols, and attention to detail.',
    descAr:
      'بدء الأعمال في الموقع وفق المعايير المعتمدة وأفضل الممارسات الفنية ومؤشرات الجودة وإرشادات السلامة والعناية بالتفاصيل.',
  },
];

export const MISSION_PILLARS = [
  {
    num: '01',
    titleEn: 'Quality & Craftsmanship',
    titleAr: 'الجودة وإتقان التنفيذ',
    descEn: 'Durable construction workmanship and clean finishes checked at each project milestone.',
    descAr: 'تنفيذ أعمال إنشائية متينة وتشطيبات عملية تخضع للمراجعة الهندسية في كل مرحلة من مراحل المشروع.',
  },
  {
    num: '02',
    titleEn: 'Innovation & Technology',
    titleAr: 'الابتكار والتقنية',
    descEn: 'Practical building methods and modern tools that improve site efficiency and long-term building performance.',
    descAr: 'اعتماد أساليب بناء حديثة وأدوات عملية ترفع كفاءة الموقع وتدعم أداء المباني على المدى الطويل.',
  },
  {
    num: '03',
    titleEn: 'Client-Focused Delivery',
    titleAr: 'التركيز على العميل',
    descEn: 'Clear communication, transparent cost control, and adherence to agreed schedules.',
    descAr: 'التواصل الواضح والشفافية في إدارة التكاليف والالتزام بالمواعيد المتفق عليها مع كل مالك ومستثمر.',
  },
  {
    num: '04',
    titleEn: 'Sustainability',
    titleAr: 'الاستدامة',
    descEn: 'Responsible use of materials and durable building practices suited to the UAE climate.',
    descAr: 'الاستخدام المسؤول للموارد وتشييد مبانٍ ملائمة لمناخ دولة الإمارات توفر قيمة تشغيلية مستدامة.',
  },
];

export const QUALITY_PRINCIPLES = [
  {
    num: '01',
    titleEn: 'Quality & Craftsmanship',
    titleAr: 'الجودة وإتقان التنفيذ',
    descEn:
      'Consistent workmanship, structural integrity, and adherence to approved engineering drawings across every construction stage.',
    descAr:
      'الالتزام بجودة التنفيذ والمتانة الإنشائية ومطابقة المخططات والمواصفات الهندسية المعتمدة في كافة مراحل المشروع.',
  },
  {
    num: '02',
    titleEn: 'Continuous Improvement & Technology',
    titleAr: 'التحسين المستمر والتقنية',
    descEn:
      'Steady improvement of construction methods, site tools, and operational workflows across active projects.',
    descAr:
      'التطوير المستمر لأساليب البناء وأدوات العمل الميداني وسير العمليات في المشاريع القائمة.',
  },
  {
    num: '03',
    titleEn: 'Customer Satisfaction',
    titleAr: 'رضا العملاء',
    descEn:
      'Long-term client relationships built on responsive coordination, clear progress updates, and dependable delivery.',
    descAr:
      'بناء علاقات مستمرة مع العملاء تقوم على التنسيق المباشر وتقارير المتابعة الواضحة والوفاء بالالتزامات.',
  },
  {
    num: '04',
    titleEn: 'Sustainability',
    titleAr: 'الاستدامة',
    descEn:
      'Efficient resource utilization and long-term durability suited to residential and commercial buildings in the UAE.',
    descAr:
      'الاستخدام الكفء للموارد وضمان ديمومة المباني السكنية والتجارية في مناخ دولة الإمارات.',
  },
  {
    num: '05',
    titleEn: 'Cost Effectiveness & Efficiency',
    titleAr: 'الكفاءة وفعالية التكلفة',
    descEn:
      'Careful budget planning and resource coordination that deliver sound value without compromising build standards.',
    descAr:
      'تخطيط مالي دقيق وإدارة فعالة للموارد لتحقيق قيمة عملية متوازنة دون المساس بمعايير البناء.',
  },
  {
    num: '06',
    titleEn: 'Schedule Discipline & Project Standards',
    titleAr: 'الانضباط الزمني والالتزام بالمعايير',
    descEn:
      'Adherence to agreed timelines, milestone checks, safety guidelines, and orderly project handovers.',
    descAr:
      'الالتزام بالجداول الزمنية المتفق عليها ومراجعة مراحل الإنجاز وإرشادات السلامة وتسليم المشاريع بشكل منظم.',
  },
];

export const CORE_VALUES = [
  {
    num: '01',
    titleEn: 'Integrity',
    titleAr: 'النزاهة',
    descEn: 'Transparent, ethical, and straightforward dealings with owners, consultants, and partners.',
    descAr: 'تعاملات واضحة وأخلاقية وشفافة مع الملاك والاستشاريين والشركاء.',
  },
  {
    num: '02',
    titleEn: 'Quality Control',
    titleAr: 'ضبط الجودة',
    descEn: 'Adherence to local Abu Dhabi standards, approved drawings, and technical inspections at every step.',
    descAr: 'الالتزام بالمعايير المحلية في أبوظبي والمخططات المعتمدة والفحوصات الفنية في كل مرحلة.',
  },
  {
    num: '03',
    titleEn: 'Accountability',
    titleAr: 'المسؤولية',
    descEn: 'Direct management ownership of schedules, budgets, and on-site safety requirements.',
    descAr: 'إشراف إداري مباشر يتحمل مسؤولية الجداول الزمنية والميزانيات ومتطلبات السلامة في الموقع.',
  },
  {
    num: '04',
    titleEn: 'Collaboration',
    titleAr: 'التعاون',
    descEn: 'Consistent communication and coordinated teamwork from initial assessment through handover.',
    descAr: 'تواصل مستمر وعمل جماعي منظم من التقييم المبدئي وحتى تسليم المشروع.',
  },
];

export const NAV_ITEMS = [
  { key: 'home', path: '/', labelEn: 'Home', labelAr: 'الرئيسية' },
  { key: 'services', path: '/services', labelEn: 'Services', labelAr: 'خدماتنا' },
  { key: 'projects', path: '/projects', labelEn: 'Projects', labelAr: 'المشاريع' },
  { key: 'about', path: '/about', labelEn: 'About', labelAr: 'من نحن' },
  { key: 'quality', path: '/quality', labelEn: 'Quality & Approach', labelAr: 'الجودة والمنهجية' },
  { key: 'contact', path: '/contact', labelEn: 'Contact', labelAr: 'اتصل بنا' },
] as const;

export function getLocalizedPath(path: string, locale: Locale): string {
  const clean = path === '/' ? '/' : path.startsWith('/') ? path : `/${path}`;
  if (locale === 'ar') {
    return clean === '/' ? '/ar' : `/ar${clean}`;
  }
  return clean;
}
