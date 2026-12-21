'use client';

import React, { useMemo, useRef, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Search, ArrowUpRight, ArrowUpLeft } from 'lucide-react';
import { useLanguage } from '@/lib/language-context';
import { PROJECT_PHOTOS_ARE_ACTUAL } from '@/src/config/brand';
import {
  PROJECTS,
  computeProjectStats,
  filterAndSortProjects,
  formatAedAmount,
  getProjectYears,
  parseStatusFilterParam,
  parseSortParam,
  parseYearFilterParam,
  type ProjectRecord,
  type ProjectSortKey,
  type ProjectStatusFilter,
} from '@/src/data/projects';
import { getCopy } from '@/src/data/i18n';
import { useHairlineDraw, useImageReveal, useLineReveal } from '@/src/lib/motion';
import { Eyebrow } from '@/src/components/ui/Eyebrow';
import { Hairline } from '@/src/components/ui/Hairline';
import { MediaSlot } from '@/src/components/media/MediaSlot';
import { ProjectDetailModal } from '@/src/components/projects/ProjectDetailModal';
import ClosingCtaBand from '@/components/ClosingCtaBand';

export default function ProjectsView() {
  const scopeRef = useRef<HTMLDivElement | null>(null);
  const { lang, isAr } = useLanguage();
  const copy = getCopy(lang);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const initialStatus = parseStatusFilterParam(searchParams?.get('status') ?? null);
  const initialYear = parseYearFilterParam(searchParams?.get('year') ?? null);
  const initialSort = parseSortParam(searchParams?.get('sort') ?? null);
  const initialQuery = searchParams?.get('q') ?? '';
  const initialProjectId = searchParams?.get('project') ?? null;

  const [statusFilter, setStatusFilter] = useState<ProjectStatusFilter>(initialStatus);
  const [yearFilter, setYearFilter] = useState<number | 'all'>(initialYear);
  const [sortBy, setSortBy] = useState<ProjectSortKey>(initialSort);
  const [searchQuery, setSearchQuery] = useState<string>(initialQuery);
  const [selectedProject, setSelectedProject] = useState<ProjectRecord | null>(() =>
    initialProjectId ? PROJECTS.find((p) => p.id === initialProjectId) ?? null : null
  );

  useLineReveal(scopeRef);
  useImageReveal(scopeRef, '[data-image-reveal]', isAr);
  useHairlineDraw(scopeRef, '[data-hairline]', isAr);

  const stats = useMemo(() => computeProjectStats(PROJECTS), []);
  const years = useMemo(() => getProjectYears(PROJECTS), []);
  const featured = useMemo(() => PROJECTS.filter((p) => p.featured), []);

  const filteredProjects = useMemo(
    () =>
      filterAndSortProjects(PROJECTS, {
        status: statusFilter,
        year: yearFilter,
        query: searchQuery,
        sort: sortBy,
      }),
    [statusFilter, yearFilter, searchQuery, sortBy]
  );

  const syncUrl = (next: {
    status?: ProjectStatusFilter;
    year?: number | 'all';
    sort?: ProjectSortKey;
    q?: string;
    project?: string | null;
  }) => {
    const params = new URLSearchParams(searchParams?.toString() ?? '');
    const st = next.status ?? statusFilter;
    const yr = next.year ?? yearFilter;
    const so = next.sort ?? sortBy;
    const qq = next.q ?? searchQuery;
    const pr = next.project !== undefined ? next.project : selectedProject?.id ?? null;

    if (st !== 'all') params.set('status', st);
    else params.delete('status');

    if (yr !== 'all') params.set('year', String(yr));
    else params.delete('year');

    if (so !== 'featured') params.set('sort', so);
    else params.delete('sort');

    if (qq.trim()) params.set('q', qq.trim());
    else params.delete('q');

    if (pr) params.set('project', pr);
    else params.delete('project');

    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const resetFilters = () => {
    setStatusFilter('all');
    setYearFilter('all');
    setSortBy('featured');
    setSearchQuery('');
    syncUrl({ status: 'all', year: 'all', sort: 'featured', q: '' });
  };

  const openModal = (project: ProjectRecord) => {
    setSelectedProject(project);
    syncUrl({ project: project.id });
  };

  const closeModal = () => {
    setSelectedProject(null);
    syncUrl({ project: null });
  };

  const CornerArrow = isAr ? ArrowUpLeft : ArrowUpRight;

  return (
    <div
      ref={scopeRef}
      className="flex flex-col bg-[#FBF7F1] dark:bg-[#1F1A16] text-[#1F1A16] dark:text-[#F3EADD]"
    >
      {/* Hero */}
      <section className="pt-32 sm:pt-36 pb-16 lg:pb-20 page-gutter border-b border-[#1F1A16]/14 dark:border-[#F3EADD]/14">
        <div className="mx-auto max-w-[1440px] space-y-10">
          <div className="space-y-6">
            <div data-line-reveal>
              <Eyebrow>{copy.projects.eyebrow}</Eyebrow>
            </div>
            <h1
              data-line-reveal
              className="display-hero text-[#1F1A16] dark:text-[#F3EADD] max-w-[16ch]"
            >
              {copy.projects.heading}
            </h1>
            <p
              data-line-reveal
              className="text-base sm:text-lg lg:text-xl text-[#6B6057] dark:text-[#B8AEA3] max-w-2xl leading-relaxed"
            >
              {copy.projects.subtitle}
            </p>
          </div>

          <Hairline />

          {/* Summary Row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <p className="text-xs text-[#6B6057] dark:text-[#B8AEA3] mb-1">
                {copy.projects.totalListed}
              </p>
              <p dir="ltr" className="text-4xl font-light tabular-nums">
                {stats.totalCount}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#6B6057] dark:text-[#B8AEA3] mb-1">
                {copy.projects.completed}
              </p>
              <p dir="ltr" className="text-4xl font-light tabular-nums">
                {stats.completedCount}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#6B6057] dark:text-[#B8AEA3] mb-1">
                {copy.projects.inProgress}
              </p>
              <p dir="ltr" className="text-4xl font-light tabular-nums">
                {stats.inProgressCount}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#6B6057] dark:text-[#B8AEA3] mb-1">
                {copy.projects.combinedValue}
              </p>
              <p dir="ltr" className="text-3xl sm:text-4xl font-light tabular-nums">
                {stats.totalValueMillionsFormatted}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Row */}
      <section className="bg-[#F3EADD] dark:bg-[#2B241E] border-b border-[#1F1A16]/14 dark:border-[#F3EADD]/14 page-gutter py-20 lg:py-24">
        <div className="mx-auto max-w-[1440px] space-y-10">
          <div className="space-y-3">
            <Eyebrow>{copy.projects.featuredEyebrow}</Eyebrow>
            <h2 className="heading-section text-[#1F1A16] dark:text-[#F3EADD]">
              {copy.projects.featuredHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featured.map((project) => {
              const slotId = `project-card-${String(project.order).padStart(2, '0')}`;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => openModal(project)}
                  className="group text-start flex flex-col gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1793D4] focus-visible:outline-offset-4 rounded-2xl"
                >
                  <div data-image-reveal className="overflow-hidden rounded-2xl w-full">
                    <MediaSlot
                      id={slotId}
                      locale={lang}
                      zoomOnHover
                      sizes="(max-width: 768px) 94vw, 30vw"
                    />
                  </div>
                  <div className="w-full space-y-2 border-t border-[#1F1A16]/14 dark:border-[#F3EADD]/14 pt-4">
                    <div className="flex items-center justify-between text-xs text-[#6B6057] dark:text-[#B8AEA3]">
                      <span>
                        {project.status === 'completed'
                          ? copy.projects.completed
                          : copy.projects.inProgress}
                      </span>
                      <span dir="ltr" className="tabular-nums">
                        {project.year ?? copy.projects.ongoing}
                      </span>
                    </div>
                    <h3 className="text-lg font-medium text-[#1F1A16] dark:text-[#F3EADD] group-hover:text-[#8E3315] dark:group-hover:text-[#E8845C] transition-colors leading-snug">
                      {isAr ? project.titleAr : project.titleEn}
                    </h3>
                    <p dir="ltr" className="text-sm font-semibold tabular-nums">
                      AED {formatAedAmount(project.amountAed)}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Filter Bar & Hairline-Ruled Project Ledger */}
      <section className="page-gutter py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] space-y-10">
          <div className="space-y-3">
            <Eyebrow>{copy.projects.ledgerEyebrow}</Eyebrow>
            <h2 className="heading-section text-[#1F1A16] dark:text-[#F3EADD]">
              {copy.projects.ledgerHeading}
            </h2>
          </div>

          {!PROJECT_PHOTOS_ARE_ACTUAL && (
            <p className="text-xs sm:text-sm text-[#6B6057] dark:text-[#B8AEA3] border-s-2 border-[#C2491D] dark:border-[#E8845C] ps-4">
              {copy.projects.illustrativeBanner}
            </p>
          )}

          {/* Controls */}
          <div className="flex flex-col gap-5 border-y border-[#1F1A16]/14 dark:border-[#F3EADD]/14 py-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              {/* Status Chips */}
              <div
                role="group"
                aria-label={copy.projects.filterStatusAria}
                className="flex flex-wrap items-center gap-2"
              >
                {(['all', 'completed', 'in-progress'] as ProjectStatusFilter[]).map((st) => {
                  const active = statusFilter === st;
                  const label =
                    st === 'all'
                      ? copy.projects.all
                      : st === 'completed'
                      ? copy.projects.completed
                      : copy.projects.inProgress;
                  return (
                    <button
                      key={st}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        setStatusFilter(st);
                        syncUrl({ status: st });
                      }}
                      className={`min-h-[40px] rounded-[12px] px-4 py-2 text-sm font-medium border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#1F1A16] text-[#F3EADD] border-[#1F1A16] dark:bg-[#F3EADD] dark:text-[#1F1A16] dark:border-[#F3EADD]'
                          : 'bg-transparent text-[#1F1A16] dark:text-[#F3EADD] border-[#1F1A16]/18 dark:border-[#F3EADD]/20 hover:border-[#C2491D] dark:hover:border-[#E8845C]'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              {/* Year Chips */}
              <div
                role="group"
                aria-label={copy.projects.filterYearAria}
                className="flex flex-wrap items-center gap-2"
              >
                <button
                  type="button"
                  aria-pressed={yearFilter === 'all'}
                  onClick={() => {
                    setYearFilter('all');
                    syncUrl({ year: 'all' });
                  }}
                  className={`min-h-[40px] rounded-[12px] px-3.5 py-2 text-xs font-medium border transition-colors cursor-pointer ${
                    yearFilter === 'all'
                      ? 'bg-[#C2491D] text-white border-[#C2491D]'
                      : 'bg-transparent text-[#6B6057] dark:text-[#B8AEA3] border-[#1F1A16]/14 dark:border-[#F3EADD]/14 hover:border-[#C2491D]'
                  }`}
                >
                  {copy.projects.allYears}
                </button>
                {years.map((yr) => {
                  const active = yearFilter === yr;
                  return (
                    <button
                      key={yr}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        setYearFilter(yr);
                        syncUrl({ year: yr });
                      }}
                      dir="ltr"
                      className={`min-h-[40px] rounded-[12px] px-3.5 py-2 text-xs font-medium tabular-nums border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#C2491D] text-white border-[#C2491D]'
                          : 'bg-transparent text-[#6B6057] dark:text-[#B8AEA3] border-[#1F1A16]/14 dark:border-[#F3EADD]/14 hover:border-[#C2491D]'
                      }`}
                    >
                      {yr}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search
                  className="pointer-events-none absolute top-1/2 -translate-y-1/2 start-3.5 h-4 w-4 text-[#6B6057] dark:text-[#B8AEA3]"
                  strokeWidth={1.75}
                />
                <input
                  type="search"
                  value={searchQuery}
                  aria-label={copy.projects.searchAria}
                  placeholder={copy.projects.searchPlaceholder}
                  onChange={(e) => {
                    const val = e.target.value;
                    setSearchQuery(val);
                    syncUrl({ q: val });
                  }}
                  className="w-full min-h-[44px] rounded-[12px] border border-[#1F1A16]/18 dark:border-[#F3EADD]/20 bg-[#F3EADD]/45 dark:bg-[#2B241E] ps-10 pe-4 text-sm text-[#1F1A16] dark:text-[#F3EADD] placeholder:text-[#6B6057]/70 dark:placeholder:text-[#B8AEA3]/60"
                />
              </div>

              <select
                value={sortBy}
                aria-label={copy.projects.sortAria}
                onChange={(e) => {
                  const nextSort = parseSortParam(e.target.value);
                  setSortBy(nextSort);
                  syncUrl({ sort: nextSort });
                }}
                className="min-h-[44px] rounded-[12px] border border-[#1F1A16]/18 dark:border-[#F3EADD]/20 bg-[#F3EADD]/45 dark:bg-[#2B241E] px-4 text-sm text-[#1F1A16] dark:text-[#F3EADD]"
              >
                <option value="featured">{copy.projects.sortDefault}</option>
                <option value="value-desc">{copy.projects.sortValueDesc}</option>
                <option value="value-asc">{copy.projects.sortValueAsc}</option>
                <option value="year-desc">{copy.projects.sortYearDesc}</option>
              </select>
            </div>
          </div>

          {/* Hairline-Ruled Rows */}
          {filteredProjects.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <p className="text-base text-[#6B6057] dark:text-[#B8AEA3]">{copy.projects.empty}</p>
              <button
                type="button"
                onClick={resetFilters}
                className="min-h-[44px] inline-flex items-center rounded-[12px] bg-[#C2491D] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#8E3315] transition-colors cursor-pointer"
              >
                {copy.projects.reset}
              </button>
            </div>
          ) : (
            <div>
              {/* Table Header (desktop) */}
              <div className="hidden lg:grid lg:grid-cols-12 gap-4 pb-3 text-xs font-medium text-[#6B6057] dark:text-[#B8AEA3] border-b border-[#1F1A16]/14 dark:border-[#F3EADD]/14">
                <div className="col-span-6">{copy.projects.colProject}</div>
                <div className="col-span-2">{copy.projects.colStatus}</div>
                <div className="col-span-1">{copy.projects.colYear}</div>
                <div className="col-span-2 text-end">{copy.projects.colValue}</div>
                <div className="col-span-1" />
              </div>

              {filteredProjects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => openModal(project)}
                  className="group w-full text-start grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-4 items-center py-6 border-b border-[#1F1A16]/14 dark:border-[#F3EADD]/14 hover:bg-[#F3EADD]/55 dark:hover:bg-[#2B241E]/60 px-2 -mx-2 rounded-lg transition-colors cursor-pointer"
                >
                  <div className="lg:col-span-6 flex items-baseline gap-4">
                    <span
                      dir="ltr"
                      className="text-xs font-semibold tabular-nums text-[#8E3315] dark:text-[#E8845C] shrink-0"
                    >
                      {String(project.order).padStart(2, '0')}
                    </span>
                    <span className="text-base sm:text-lg font-medium text-[#1F1A16] dark:text-[#F3EADD] group-hover:text-[#8E3315] dark:group-hover:text-[#E8845C] transition-colors">
                      {isAr ? project.titleAr : project.titleEn}
                    </span>
                  </div>

                  <div className="lg:col-span-2 flex items-center gap-2 text-sm text-[#6B6057] dark:text-[#B8AEA3]">
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 shrink-0 ${
                        project.status === 'completed'
                          ? 'bg-[#8E3315] dark:bg-[#E8845C]'
                          : 'bg-[#1793D4]'
                      }`}
                    />
                    <span>
                      {project.status === 'completed'
                        ? copy.projects.completed
                        : copy.projects.inProgress}
                    </span>
                  </div>

                  <div
                    dir="ltr"
                    className="lg:col-span-1 text-sm tabular-nums text-[#6B6057] dark:text-[#B8AEA3]"
                  >
                    {project.year ?? copy.projects.ongoing}
                  </div>

                  <div
                    dir="ltr"
                    className="lg:col-span-2 lg:text-end text-sm sm:text-base font-semibold tabular-nums text-[#1F1A16] dark:text-[#F3EADD]"
                  >
                    {formatAedAmount(project.amountAed)}
                  </div>

                  <div className="hidden lg:flex lg:col-span-1 justify-end text-[#6B6057] dark:text-[#B8AEA3] group-hover:text-[#8E3315] dark:group-hover:text-[#E8845C]">
                    <CornerArrow className="h-4 w-4" strokeWidth={1.75} />
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      <ProjectDetailModal project={selectedProject} onClose={closeModal} />
      <ClosingCtaBand />
    </div>
  );
}
