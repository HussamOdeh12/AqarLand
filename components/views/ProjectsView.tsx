'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useLanguage } from '@/lib/language-context';
import { PROJECT_PHOTOS_ARE_ACTUAL } from '@/src/config/brand';
import { getLocalizedPath } from '@/src/data/content';
import {
  PROJECTS,
  PROJECT_SCOPE_LABELS,
  ProjectRecord,
  ProjectScopeKey,
  ProjectSortKey,
  ProjectStatusFilter,
  computeProjectStats,
  filterAndSortProjects,
  formatAedAmount,
  parseScopeFilterParam,
  parseSortParam,
  parseStatusFilterParam,
} from '@/src/data/projects';
import ClosingCtaBand from '@/components/ClosingCtaBand';
import { Search, X, ArrowRight, ArrowLeft, RotateCcw } from 'lucide-react';

export default function ProjectsView() {
  const { lang, isAr } = useLanguage();
  const router = useRouter();
  const pathname = usePathname() || '/projects';
  const searchParams = useSearchParams();
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  const statusFilter: ProjectStatusFilter = parseStatusFilterParam(searchParams?.get('status') ?? null);
  const scopeFilter: ProjectScopeKey | 'all' = parseScopeFilterParam(searchParams?.get('scope') ?? null);
  const sortKey: ProjectSortKey = parseSortParam(searchParams?.get('sort') ?? null);
  const queryFilter: string = searchParams?.get('q') ?? '';

  const [selectedProject, setSelectedProject] = useState<ProjectRecord | null>(null);

  const stats = useMemo(() => computeProjectStats(PROJECTS), []);

  const filteredProjects = useMemo(
    () =>
      filterAndSortProjects(PROJECTS, {
        status: statusFilter,
        scope: scopeFilter,
        query: queryFilter,
        sort: sortKey,
      }),
    [statusFilter, scopeFilter, queryFilter, sortKey]
  );

  const updateQueryParams = (updates: Record<string, string | null>) => {
    const params = new URLSearchParams(searchParams?.toString() ?? '');
    for (const [k, v] of Object.entries(updates)) {
      if (!v || v === 'all' || (k === 'sort' && v === 'featured')) {
        params.delete(k);
      } else {
        params.set(k, v);
      }
    }
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const statusTabs: { id: ProjectStatusFilter; labelEn: string; labelAr: string; count: number }[] = [
    { id: 'all', labelEn: 'All', labelAr: 'الكل', count: stats.totalCount },
    { id: 'completed', labelEn: 'Completed', labelAr: 'مكتمل', count: stats.completedCount },
    { id: 'in-progress', labelEn: 'In Progress', labelAr: 'قيد التنفيذ', count: stats.inProgressCount },
  ];

  const allScopes = Object.keys(PROJECT_SCOPE_LABELS) as ProjectScopeKey[];

  return (
    <div className="flex flex-col bg-[#FBF7F1] dark:bg-[#1F1A16] text-[#1F1A16] dark:text-[#F3EADD]">
      {/* 1. Header + Computed KPI Summary */}
      <section className="border-b border-[#E3D7C7] dark:border-[#3D332B] bg-[#F3EADD]/55 dark:bg-[#2B241E]/45 py-16 lg:py-24 pattern-brick">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 space-y-10">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold text-[#8E3315] dark:text-[#E8845C]">
              {isAr ? 'محفظة المشاريع • عقار لاند' : 'Project Portfolio · Aqar Land'}
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#1F1A16] dark:text-[#F3EADD] leading-tight text-balance">
              {isAr ? 'مشاريع عقار لاند الموثقة' : 'Documented Projects & Works'}
            </h1>
            <p className="text-base sm:text-lg text-[#6B6057] dark:text-[#C2B5A6] leading-relaxed">
              {isAr
                ? 'سجل المشاريع السكنية والتعديلات المعمارية التي تتولى عقار لاند تنفيذها في أبوظبي.'
                : 'Verified record of residential villa construction and architectural modification projects delivered by Aqar Land.'}
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <div className="rounded-xl border border-[#DFD1C0] dark:border-[#3D332B] bg-[#FBF7F1] dark:bg-[#1F1A16] p-5">
              <p className="text-xs font-medium text-[#6B6057] dark:text-[#C2B5A6]">
                {isAr ? 'إجمالي المشاريع' : 'Total Listed'}
              </p>
              <p className="mt-1 text-2xl font-bold tabular-nums">{stats.totalCount}</p>
            </div>
            <div className="rounded-xl border border-[#DFD1C0] dark:border-[#3D332B] bg-[#FBF7F1] dark:bg-[#1F1A16] p-5">
              <p className="text-xs font-medium text-[#6B6057] dark:text-[#C2B5A6]">
                {isAr ? 'مكتمل' : 'Completed'}
              </p>
              <p className="mt-1 text-2xl font-bold tabular-nums">{stats.completedCount}</p>
            </div>
            <div className="rounded-xl border border-[#DFD1C0] dark:border-[#3D332B] bg-[#FBF7F1] dark:bg-[#1F1A16] p-5">
              <p className="text-xs font-medium text-[#6B6057] dark:text-[#C2B5A6]">
                {isAr ? 'قيد التنفيذ' : 'In Progress'}
              </p>
              <p className="mt-1 text-2xl font-bold text-[#8E3315] dark:text-[#E8845C] tabular-nums">
                {stats.inProgressCount}
              </p>
            </div>
            <div className="rounded-xl border border-[#DFD1C0] dark:border-[#3D332B] bg-[#FBF7F1] dark:bg-[#1F1A16] p-5">
              <p className="text-xs font-medium text-[#6B6057] dark:text-[#C2B5A6]">
                {isAr ? 'إجمالي قيمة المشاريع (درهم)' : 'Combined Project Value (AED)'}
              </p>
              <p className="mt-1 text-2xl font-bold text-[#8E3315] dark:text-[#E8845C] tabular-nums" dir="ltr">
                {stats.totalValueMillionsFormatted}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Filter / Scope / Search / Sort Bar */}
      <section className="sticky top-20 z-30 border-b border-[#E3D7C7] dark:border-[#3D332B] bg-[#FBF7F1]/95 dark:bg-[#1F1A16]/95 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-4 space-y-3">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Status Filter Buttons */}
            <div
              role="group"
              aria-label={isAr ? 'تصفية حسب الحالة' : 'Filter by status'}
              className="flex flex-wrap items-center gap-2"
            >
              {statusTabs.map((tab) => {
                const isActive = statusFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => updateQueryParams({ status: tab.id })}
                    className={`min-h-[42px] inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold border transition-colors focus-visible:outline-2 focus-visible:outline-[#1793D4] ${
                      isActive
                        ? 'border-[#C2491D] bg-[#C2491D] text-white'
                        : 'border-[#DFD1C0] dark:border-[#3D332B] bg-[#F3EADD]/50 dark:bg-[#2B241E] text-[#1F1A16] dark:text-[#F3EADD] hover:border-[#C2491D]'
                    }`}
                  >
                    <span>{isAr ? tab.labelAr : tab.labelEn}</span>
                    <span className="tabular-nums opacity-85">({tab.count})</span>
                  </button>
                );
              })}
            </div>

            {/* Search & Sort Controls */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 sm:flex-initial sm:w-64">
                <Search className="pointer-events-none absolute top-1/2 -translate-y-1/2 start-3.5 h-4 w-4 text-[#6B6057] dark:text-[#C2B5A6]" />
                <input
                  type="search"
                  aria-label={isAr ? 'بحث في المشاريع' : 'Search projects'}
                  value={queryFilter}
                  onChange={(e) => updateQueryParams({ q: e.target.value || null })}
                  placeholder={isAr ? 'بحث بالوصف أو المرفق...' : 'Search scope or year...'}
                  className="min-h-[42px] w-full rounded-xl border border-[#DFD1C0] dark:border-[#3D332B] bg-[#FBF7F1] dark:bg-[#2B241E] ps-10 pe-4 py-2 text-sm text-[#1F1A16] dark:text-[#F3EADD] placeholder:text-[#6B6057]/75 dark:placeholder:text-[#C2B5A6]/65 focus:outline-2 focus:outline-[#1793D4]"
                />
              </div>

              <select
                aria-label={isAr ? 'ترتيب المشاريع' : 'Sort projects'}
                value={sortKey}
                onChange={(e) => updateQueryParams({ sort: e.target.value })}
                className="min-h-[42px] rounded-xl border border-[#DFD1C0] dark:border-[#3D332B] bg-[#FBF7F1] dark:bg-[#2B241E] px-3.5 py-2 text-xs font-semibold text-[#1F1A16] dark:text-[#F3EADD] focus:outline-2 focus:outline-[#1793D4]"
              >
                <option value="featured">{isAr ? 'الترتيب الافتراضي' : 'Default order'}</option>
                <option value="value-desc">{isAr ? 'الأعلى قيمة (درهم)' : 'Highest value (AED)'}</option>
                <option value="value-asc">{isAr ? 'الأقل قيمة (درهم)' : 'Lowest value (AED)'}</option>
                <option value="year-desc">{isAr ? 'الأحدث' : 'Most recent'}</option>
              </select>
            </div>
          </div>

          {/* Scope Tag Filter Buttons */}
          <div
            role="group"
            aria-label={isAr ? 'تصفية حسب نطاق العمل' : 'Filter by scope element'}
            className="flex items-center gap-2 overflow-x-auto pb-1"
          >
            <button
              type="button"
              aria-pressed={scopeFilter === 'all'}
              onClick={() => updateQueryParams({ scope: null })}
              className={`min-h-[36px] shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium border transition-colors ${
                scopeFilter === 'all'
                  ? 'border-[#1F1A16] dark:border-[#F3EADD] bg-[#1F1A16] dark:bg-[#F3EADD] text-[#FBF7F1] dark:text-[#1F1A16]'
                  : 'border-[#DFD1C0] dark:border-[#3D332B] text-[#6B6057] dark:text-[#C2B5A6] hover:border-[#C2491D]'
              }`}
            >
              {isAr ? 'جميع النطاقات' : 'All Scopes'}
            </button>

            {allScopes.map((sKey) => {
              const active = scopeFilter === sKey;
              return (
                <button
                  key={sKey}
                  type="button"
                  aria-pressed={active}
                  onClick={() => updateQueryParams({ scope: active ? null : sKey })}
                  className={`min-h-[36px] shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium border transition-colors ${
                    active
                      ? 'border-[#1F1A16] dark:border-[#F3EADD] bg-[#1F1A16] dark:bg-[#F3EADD] text-[#FBF7F1] dark:text-[#1F1A16]'
                      : 'border-[#DFD1C0] dark:border-[#3D332B] text-[#6B6057] dark:text-[#C2B5A6] hover:border-[#C2491D]'
                  }`}
                >
                  {isAr ? PROJECT_SCOPE_LABELS[sKey].ar : PROJECT_SCOPE_LABELS[sKey].en}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Projects Grid */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          {filteredProjects.length === 0 ? (
            <div className="rounded-2xl border border-[#DFD1C0] dark:border-[#3D332B] bg-[#F3EADD]/40 dark:bg-[#2B241E] p-12 text-center space-y-4">
              <p className="text-base font-semibold text-[#1F1A16] dark:text-[#F3EADD]">
                {isAr ? 'لم يتم العثور على مشاريع مطابقة للتصفية الحالية.' : 'No projects match your current filters.'}
              </p>
              <button
                type="button"
                onClick={() => updateQueryParams({ status: null, scope: null, q: null, sort: null })}
                className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-[#C2491D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#8E3315] transition-colors"
              >
                <RotateCcw className="h-4 w-4" />
                <span>{isAr ? 'إعادة ضبط الفلاتر' : 'Reset Filters'}</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredProjects.map((project) => {
                const isCompleted = project.status === 'completed';
                return (
                  <article
                    key={project.id}
                    className="rounded-2xl border border-[#DFD1C0] dark:border-[#3D332B] bg-[#F3EADD]/40 dark:bg-[#2B241E]/85 overflow-hidden flex flex-col"
                  >
                    <div className="relative aspect-[4/3] w-full bg-[#2B241E]">
                      <Image
                        src={project.imageUrl}
                        alt={isAr ? project.altAr : project.altEn}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover"
                      />
                    </div>
                    {!PROJECT_PHOTOS_ARE_ACTUAL && (
                      <p className="px-6 pt-3 text-[11px] text-[#6B6057] dark:text-[#C2B5A6]">
                        {isAr ? 'صورة توضيحية' : 'Illustrative image'}
                      </p>
                    )}

                    <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#6B6057] dark:text-[#C2B5A6]">
                          <span
                            className={
                              isCompleted
                                ? 'font-semibold text-[#1F1A16] dark:text-[#F3EADD]'
                                : 'font-semibold text-[#8E3315] dark:text-[#E8845C]'
                            }
                          >
                            {isCompleted
                              ? isAr
                                ? 'مكتمل'
                                : 'Completed'
                              : isAr
                              ? 'قيد التنفيذ'
                              : 'In Progress'}
                          </span>
                          {project.year && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="tabular-nums">{project.year}</span>
                            </>
                          )}
                        </div>

                        <h2 className="text-lg font-bold text-[#1F1A16] dark:text-[#F3EADD] leading-snug">
                          {isAr ? project.titleAr : project.titleEn}
                        </h2>

                        <p className="text-sm font-semibold text-[#8E3315] dark:text-[#E8845C] tabular-nums">
                          {isAr
                            ? `قيمة المشروع (درهم): ${formatAedAmount(project.amountAed)}`
                            : `Project value (AED): ${formatAedAmount(project.amountAed)}`}
                        </p>

                        <p className="text-xs text-[#6B6057] dark:text-[#C2B5A6] leading-relaxed">
                          {project.scopes
                            .map((sc) => (isAr ? PROJECT_SCOPE_LABELS[sc].ar : PROJECT_SCOPE_LABELS[sc].en))
                            .join(' · ')}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-[#E3D7C7] dark:border-[#3D332B] flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="min-h-[40px] text-sm font-semibold text-[#8E3315] dark:text-[#E8845C] hover:underline focus-visible:outline-2 focus-visible:outline-[#1793D4] rounded-md"
                        >
                          {isAr ? 'عرض النطاق الكامل' : 'View full scope'}
                        </button>

                        <Link
                          href={`${getLocalizedPath('/contact', lang)}?project=${project.id}`}
                          className="min-h-[40px] inline-flex items-center gap-1.5 text-xs font-semibold text-[#1F1A16] dark:text-[#F3EADD] hover:text-[#8E3315] dark:hover:text-[#E8845C]"
                        >
                          <span>{isAr ? 'مشروع مماثل' : 'Inquire'}</span>
                          <ArrowIcon className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Accessible Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 sm:p-6"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-2xl rounded-2xl border border-[#DFD1C0] dark:border-[#3D332B] bg-[#FBF7F1] dark:bg-[#1F1A16] overflow-hidden shadow-xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] w-full bg-[#2B241E]">
              <Image
                src={selectedProject.imageUrl}
                alt={isAr ? selectedProject.altAr : selectedProject.altEn}
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label={isAr ? 'إغلاق نافذة المشروع' : 'Close project details'}
                className="absolute top-3 end-3 min-h-[42px] min-w-[42px] inline-flex items-center justify-center rounded-xl bg-[#1F1A16]/80 text-white hover:bg-[#C2491D] transition-colors focus-visible:outline-2 focus-visible:outline-[#1793D4]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              {!PROJECT_PHOTOS_ARE_ACTUAL && (
                <p className="text-xs text-[#6B6057] dark:text-[#C2B5A6]">
                  {isAr ? 'صورة توضيحية' : 'Illustrative image'}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#6B6057] dark:text-[#C2B5A6]">
                <span className="font-semibold text-[#8E3315] dark:text-[#E8845C]">
                  {selectedProject.status === 'completed'
                    ? isAr
                      ? 'مكتمل'
                      : 'Completed'
                    : isAr
                    ? 'قيد التنفيذ'
                    : 'In Progress'}
                </span>
                {selectedProject.year && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{selectedProject.year}</span>
                  </>
                )}
              </div>

              <h2 id="project-modal-title" className="text-2xl font-bold text-[#1F1A16] dark:text-[#F3EADD]">
                {isAr ? selectedProject.titleAr : selectedProject.titleEn}
              </h2>

              <p className="text-base font-semibold text-[#8E3315] dark:text-[#E8845C] tabular-nums">
                {isAr
                  ? `قيمة المشروع (درهم): ${formatAedAmount(selectedProject.amountAed)}`
                  : `Project value (AED): ${formatAedAmount(selectedProject.amountAed)}`}
              </p>

              <p className="text-sm sm:text-base text-[#6B6057] dark:text-[#C2B5A6] leading-relaxed">
                {isAr ? selectedProject.scopeSummaryAr : selectedProject.scopeSummaryEn}
              </p>

              <div className="pt-2 border-t border-[#E3D7C7] dark:border-[#3D332B]">
                <p className="text-xs font-semibold text-[#6B6057] dark:text-[#C2B5A6] mb-1.5">
                  {isAr ? 'عناصر النطاق:' : 'Included Elements:'}
                </p>
                <p className="text-sm font-medium text-[#1F1A16] dark:text-[#F3EADD]">
                  {selectedProject.scopes
                    .map((sc) => (isAr ? PROJECT_SCOPE_LABELS[sc].ar : PROJECT_SCOPE_LABELS[sc].en))
                    .join(' · ')}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E3D7C7] dark:border-[#3D332B] flex flex-wrap items-center justify-between gap-3">
                <Link
                  href={`${getLocalizedPath('/contact', lang)}?project=${selectedProject.id}`}
                  className="min-h-[46px] inline-flex items-center gap-2 rounded-xl bg-[#C2491D] px-6 py-3 text-sm font-semibold text-white hover:bg-[#8E3315] transition-colors"
                >
                  <span>{isAr ? 'طلب استشارة لمشروع مماثل' : 'Discuss a Similar Project'}</span>
                  <ArrowIcon className="h-4 w-4" />
                </Link>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="min-h-[44px] rounded-xl border border-[#DFD1C0] dark:border-[#3D332B] px-5 py-2.5 text-sm font-semibold text-[#1F1A16] dark:text-[#F3EADD]"
                >
                  {isAr ? 'إغلاق' : 'Close'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <ClosingCtaBand />
    </div>
  );
}
