export type ProjectStatus = 'completed' | 'in-progress';
export type ProjectStatusFilter = 'all' | ProjectStatus;
export type ProjectScopeKey =
  | 'villa'
  | 'redesign'
  | 'service-annex'
  | 'electricity-room'
  | 'external-fence'
  | 'majlis'
  | 'landscaping'
  | 'guard-room';
export type ProjectSortKey = 'featured' | 'value-desc' | 'value-asc' | 'year-desc';

export interface ProjectRecord {
  id: string;
  order: number;
  titleEn: string;
  titleAr: string;
  status: ProjectStatus;
  year?: number;
  amountAed: number;
  scopeSummaryEn: string;
  scopeSummaryAr: string;
  scopes: ProjectScopeKey[];
  imageUrl: string;
  altEn: string;
  altAr: string;
  featured: boolean;
}

export const PROJECT_SCOPE_LABELS: Record<ProjectScopeKey, { en: string; ar: string }> = {
  villa: { en: 'Residential Villa', ar: 'فيلا سكنية' },
  redesign: { en: 'Redesign & Modifications', ar: 'إعادة تصميم وتعديلات' },
  'service-annex': { en: 'Service Annex', ar: 'ملحق خدمات' },
  'electricity-room': { en: 'Electricity Room', ar: 'غرفة كهرباء' },
  'external-fence': { en: 'External Fence / Wall', ar: 'سور / جدار خارجي' },
  majlis: { en: 'External Majlis', ar: 'مجلس خارجي' },
  landscaping: { en: 'Landscaping', ar: 'تنسيق حدائق' },
  'guard-room': { en: 'Guard Room', ar: 'غرفة حارس' },
};

export const PROJECTS: ProjectRecord[] = [
  {
    id: 'villa-ground-first-roof-service-annex',
    order: 1,
    titleEn: 'Residential Villa — Ground Floor, First Floor, Roof & Service Annex',
    titleAr: 'فيلا سكنية — طابق أرضي، طابق أول، سطح، وملحق خدمات',
    status: 'completed',
    year: 2023,
    amountAed: 1_250_000,
    scopeSummaryEn:
      'Complete two-storey residential villa construction including ground floor, first floor, accessible roof, and dedicated service annex.',
    scopeSummaryAr:
      'تشييد فيلا سكنية متكاملة تشمل الطابق الأرضي والطابق الأول والسطح وملحق الخدمات المستقل.',
    scopes: ['villa', 'service-annex'],
    imageUrl: '/images/projects/aqar-land-villa-01.jpg',
    altEn: 'Residential villa exterior featuring ground floor, first floor, roof level, and service annex (2023)',
    altAr: 'واجهة فيلا سكنية تضم طابقاً أرضياً وطابقاً أول وسطحاً وملحق خدمات (2023)',
    featured: true,
  },
  {
    id: 'villa-ground-first-electricity-room-fence',
    order: 2,
    titleEn: 'Residential Villa — Ground Floor, First Floor, Electricity Room & External Fence',
    titleAr: 'فيلا سكنية — طابق أرضي، طابق أول، غرفة كهرباء، وسور خارجي',
    status: 'in-progress',
    amountAed: 2_000_000,
    scopeSummaryEn:
      'Residential villa development comprising ground and first floors alongside a standalone electricity room and perimeter boundary fence.',
    scopeSummaryAr:
      'مشروع بناء فيلا سكنية من طابقين أرضي وأول مع غرفة كهرباء مستقلة وسور محيط للموقع.',
    scopes: ['villa', 'electricity-room', 'external-fence'],
    imageUrl: '/images/projects/aqar-land-villa-02.jpg',
    altEn: 'Residential villa construction with ground floor, first floor, electricity room, and perimeter fence',
    altAr: 'مشروع فيلا سكنية يضم طابقاً أرضياً وطابقاً أول وغرفة كهرباء وسوراً خارجياً',
    featured: true,
  },
  {
    id: 'villa-ground-first-service-annex-electricity-fence',
    order: 3,
    titleEn: 'Residential Villa — Ground Floor, First Floor, Service Annex, Electricity Room & External Fence',
    titleAr: 'فيلا سكنية — طابق أرضي، طابق أول، ملحق خدمات، غرفة كهرباء، وسور خارجي',
    status: 'in-progress',
    amountAed: 1_250_000,
    scopeSummaryEn:
      'Two-level residential villa package covering main residence, service annex block, utility electricity room, and boundary fencing.',
    scopeSummaryAr:
      'أعمال تشييد فيلا سكنية من طابقين تضم المبنى الرئيسي وملحق الخدمات وغرفة الكهرباء والسور الخارجي.',
    scopes: ['villa', 'service-annex', 'electricity-room', 'external-fence'],
    imageUrl: '/images/projects/aqar-land-villa-03.jpg',
    altEn: 'Residential villa compound showing main residence, service annex, electricity room, and external fence',
    altAr: 'مشروع فيلا سكنية يضم طابقاً أرضياً وطابقاً أول وملحق خدمات وغرفة كهرباء وسوراً خارجياً',
    featured: true,
  },
  {
    id: 'redesign-interior-ground-first-annex-landscaping',
    order: 4,
    titleEn: 'Redesign & Interior Modifications — Ground Floor, First Floor, Service Annex & Landscaping',
    titleAr: 'إعادة تصميم وتعديلات داخلية — طابق أرضي، طابق أول، ملحق خدمات، وتنسيق حدائق',
    status: 'completed',
    year: 2024,
    amountAed: 2_000_000,
    scopeSummaryEn:
      'Comprehensive architectural redesign and interior remodeling across ground floor, first floor, service annex, and exterior garden landscaping.',
    scopeSummaryAr:
      'إعادة تصميم معمارية وتعديلات داخلية شاملة للطابقين الأرضي والأول وملحق الخدمات مع تنسيق الحدائق الخارجية.',
    scopes: ['redesign', 'service-annex', 'landscaping'],
    imageUrl: '/images/projects/aqar-land-villa-04.jpg',
    altEn: 'Refurbished residential villa interior modification, service annex, and landscaped courtyard (2024)',
    altAr: 'أعمال إعادة تصميم وتعديلات داخلية لفيلا سكنية مع ملحق خدمات وتنسيق حدائق (2024)',
    featured: false,
  },
  {
    id: 'villa-ground-first-majlis-fence',
    order: 5,
    titleEn: 'Residential Villa — Ground Floor, First Floor, External Majlis & External Fence',
    titleAr: 'فيلا سكنية — طابق أرضي، طابق أول، مجلس خارجي، وسور خارجي',
    status: 'in-progress',
    amountAed: 1_750_000,
    scopeSummaryEn:
      'Residential villa construction incorporating ground floor, first floor, detached external guest majlis, and perimeter boundary fence.',
    scopeSummaryAr:
      'بناء فيلا سكنية من طابق أرضي وطابق أول مع مجلس خارجي مستقل وسور خارجي للمجمع.',
    scopes: ['villa', 'majlis', 'external-fence'],
    imageUrl: '/images/projects/aqar-land-villa-05.jpg',
    altEn: 'Residential villa elevation featuring ground and first floors, external guest majlis, and boundary fence',
    altAr: 'فيلا سكنية تضم طابقاً أرضياً وطابقاً أول ومجلساً خارجياً وسوراً محيطاً',
    featured: false,
  },
  {
    id: 'villa-ground-first-service-annex-electricity-wall',
    order: 6,
    titleEn: 'Residential Villa — Ground Floor, First Floor, Service Annex, Electricity Room & External Wall',
    titleAr: 'فيلا سكنية — طابق أرضي، طابق أول، ملحق خدمات، غرفة كهرباء، وجدار خارجي',
    status: 'completed',
    year: 2024,
    amountAed: 2_000_000,
    scopeSummaryEn:
      'Turnkey residential villa execution comprising two main residential levels, service annex, electricity room, and masonry boundary wall.',
    scopeSummaryAr:
      'تنفيذ متكامل لفيلا سكنية من طابقين مع ملحق خدمات وغرفة كهرباء وجدار خارجي محيط.',
    scopes: ['villa', 'service-annex', 'electricity-room', 'external-fence'],
    imageUrl: '/images/projects/aqar-land-villa-06.jpg',
    altEn: 'Completed residential villa with ground and first floors, service annex, electricity room, and boundary wall (2024)',
    altAr: 'فيلا سكنية مكتملة تضم طابقين وملحق خدمات وغرفة كهرباء وجداراً خارجياً (2024)',
    featured: false,
  },
  {
    id: 'villa-ground-first-annex-guard-electrical-fence',
    order: 7,
    titleEn: 'Residential Villa — Ground Floor, First Floor, Service Annex, Guard Room, Electrical Room & External Fence',
    titleAr: 'فيلا سكنية — طابق أرضي، طابق أول، ملحق خدمات، غرفة حارس، غرفة كهرباء، وسور خارجي',
    status: 'completed',
    year: 2024,
    amountAed: 2_300_000,
    scopeSummaryEn:
      'Full residential compound build featuring ground and first floors, service annex, dedicated guard room, electrical room, and perimeter fence.',
    scopeSummaryAr:
      'تشييد مجمع فيلا سكنية يشمل الطابقين الأرضي والأول وملحق الخدمات وغرفة الحارس وغرفة الكهرباء والسور الخارجي.',
    scopes: ['villa', 'service-annex', 'guard-room', 'electricity-room', 'external-fence'],
    imageUrl: '/images/projects/aqar-land-villa-07.jpg',
    altEn: 'Completed residential compound with villa, service annex, guard room, electrical room, and fence (2024)',
    altAr: 'مجمع فيلا سكنية مكتمل يضم المبنى الرئيسي وملحق الخدمات وغرفة الحارس وغرفة الكهرباء والسور (2024)',
    featured: false,
  },
  {
    id: 'villa-ground-first-annex-electricity-fence-2025',
    order: 8,
    titleEn: 'Residential Villa — Ground Floor, First Floor, Service Annex, Electricity Room & External Fence',
    titleAr: 'فيلا سكنية — طابق أرضي، طابق أول، ملحق خدمات، غرفة كهرباء، وسور خارجي',
    status: 'completed',
    year: 2025,
    amountAed: 2_000_000,
    scopeSummaryEn:
      'Delivered two-storey residential villa project incorporating service annex block, utility electricity room, and perimeter boundary fence.',
    scopeSummaryAr:
      'مشروع فيلا سكنية منجز من طابقين أرضي وأول يشمل ملحق الخدمات وغرفة الكهرباء والسور الخارجي.',
    scopes: ['villa', 'service-annex', 'electricity-room', 'external-fence'],
    imageUrl: '/images/projects/aqar-land-villa-08.jpg',
    altEn: 'Completed residential villa featuring ground and first floors, service annex, electricity room, and fence (2025)',
    altAr: 'فيلا سكنية منجزة تضم طابقين وملحق خدمات وغرفة كهرباء وسوراً خارجياً (2025)',
    featured: false,
  },
];

export interface ProjectStats {
  totalCount: number;
  completedCount: number;
  inProgressCount: number;
  totalValueAed: number;
  totalValueMillionsFormatted: string;
}

export function computeProjectStats(items: readonly ProjectRecord[] = PROJECTS): ProjectStats {
  const totalCount = items.length;
  const completedCount = items.filter((p) => p.status === 'completed').length;
  const inProgressCount = items.filter((p) => p.status === 'in-progress').length;
  const totalValueAed = items.reduce((sum, item) => sum + item.amountAed, 0);
  const millions = totalValueAed / 1_000_000;
  const totalValueMillionsFormatted = `AED ${Number(millions.toFixed(2))}M`;
  return {
    totalCount,
    completedCount,
    inProgressCount,
    totalValueAed,
    totalValueMillionsFormatted,
  };
}

export function formatAedAmount(amountAed: number): string {
  return amountAed.toLocaleString('en-US');
}

export interface ProjectFilterOptions {
  status?: ProjectStatusFilter;
  year?: number | 'all';
  scope?: ProjectScopeKey | 'all';
  query?: string;
  sort?: ProjectSortKey;
}

export function getProjectYears(items: readonly ProjectRecord[] = PROJECTS): number[] {
  const unique = new Set<number>();
  for (const item of items) {
    if (typeof item.year === 'number') {
      unique.add(item.year);
    }
  }
  return Array.from(unique).sort((a, b) => b - a);
}

export function filterAndSortProjects(
  items: readonly ProjectRecord[],
  options: ProjectFilterOptions = {}
): ProjectRecord[] {
  const { status = 'all', year = 'all', scope = 'all', query = '', sort = 'featured' } = options;
  const normalizedQuery = query.trim().toLowerCase();

  const filtered = items.filter((project) => {
    if (status !== 'all' && project.status !== status) return false;
    if (year !== 'all' && project.year !== year) return false;
    if (scope !== 'all' && !project.scopes.includes(scope)) return false;
    if (normalizedQuery) {
      const searchable = [
        project.titleEn,
        project.titleAr,
        project.scopeSummaryEn,
        project.scopeSummaryAr,
        project.year ? String(project.year) : '',
        ...project.scopes.map((s) => `${PROJECT_SCOPE_LABELS[s].en} ${PROJECT_SCOPE_LABELS[s].ar}`),
      ]
        .join(' ')
        .toLowerCase();
      if (!searchable.includes(normalizedQuery)) return false;
    }
    return true;
  });

  const sorted = [...filtered];
  sorted.sort((a, b) => {
    if (sort === 'value-desc') {
      return b.amountAed - a.amountAed || a.order - b.order;
    }
    if (sort === 'value-asc') {
      return a.amountAed - b.amountAed || a.order - b.order;
    }
    if (sort === 'year-desc') {
      const yearA = a.year ?? 9999;
      const yearB = b.year ?? 9999;
      return yearB - yearA || a.order - b.order;
    }
    return a.order - b.order;
  });

  return sorted;
}

export function parseStatusFilterParam(val: string | null): ProjectStatusFilter {
  if (val === 'completed' || val === 'in-progress') return val;
  return 'all';
}

export function parseYearFilterParam(val: string | null): number | 'all' {
  if (!val || val === 'all') return 'all';
  const parsed = Number(val);
  if (Number.isInteger(parsed) && parsed >= 2000 && parsed <= 2100) return parsed;
  return 'all';
}

export function parseScopeFilterParam(val: string | null): ProjectScopeKey | 'all' {
  if (val && val in PROJECT_SCOPE_LABELS) return val as ProjectScopeKey;
  return 'all';
}

export function parseSortParam(val: string | null): ProjectSortKey {
  if (val === 'value-desc' || val === 'value-asc' || val === 'year-desc') return val;
  return 'featured';
}
