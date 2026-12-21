'use client';

import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { useLanguage } from '@/lib/language-context';
import { PROJECT_PHOTOS_ARE_ACTUAL } from '@/src/config/brand';
import { getLocalizedPath } from '@/src/data/content';
import {
  PROJECT_SCOPE_LABELS,
  formatAedAmount,
  type ProjectRecord,
} from '@/src/data/projects';
import { getCopy } from '@/src/data/i18n';
import { useMotion } from '@/src/lib/motion';
import { MediaSlot } from '@/src/components/media/MediaSlot';
import { ActionLink } from '@/src/components/ui/ActionLink';

interface ProjectDetailModalProps {
  project: ProjectRecord | null;
  onClose: () => void;
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  const { lang, isAr } = useLanguage();
  const copy = getCopy(lang);
  const { stopLenis, startLenis } = useMotion();
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!project) return;
    stopLenis();
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
      startLenis();
    };
  }, [project, onClose, stopLenis, startLenis]);

  if (!project) return null;

  const slotId = `project-card-${String(project.order).padStart(2, '0')}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-[#1F1A16]/75 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[#1F1A16]/18 dark:border-[#F3EADD]/18 bg-[#FBF7F1] dark:bg-[#1F1A16] text-[#1F1A16] dark:text-[#F3EADD]">
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#1F1A16]/14 dark:border-[#F3EADD]/14 bg-[#FBF7F1]/95 dark:bg-[#1F1A16]/95 backdrop-blur-sm px-6 py-4">
          <div className="flex items-center gap-3 text-xs font-medium text-[#6B6057] dark:text-[#B8AEA3]">
            <span dir="ltr" className="tabular-nums font-semibold text-[#8E3315] dark:text-[#E8845C]">
              #{String(project.order).padStart(2, '0')}
            </span>
            <span>·</span>
            <span>
              {project.status === 'completed'
                ? copy.projects.completed
                : copy.projects.inProgress}
            </span>
            <span>·</span>
            <span dir="ltr" className="tabular-nums">
              {project.year ?? copy.projects.ongoing}
            </span>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={copy.projects.closeAria}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[12px] border border-[#1F1A16]/14 dark:border-[#F3EADD]/14 text-[#1F1A16] dark:text-[#F3EADD] hover:border-[#C2491D] dark:hover:border-[#E8845C] transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <MediaSlot
            id={slotId}
            locale={lang}
            sizes="(max-width: 768px) 92vw, 720px"
          />

          {!PROJECT_PHOTOS_ARE_ACTUAL && (
            <p className="text-xs text-[#6B6057] dark:text-[#B8AEA3]">
              {copy.home.illustrativeLabel}
            </p>
          )}

          <div className="space-y-3">
            <h2
              id="project-modal-title"
              className="text-2xl sm:text-3xl font-medium tracking-tight text-[#1F1A16] dark:text-[#F3EADD] leading-snug"
            >
              {isAr ? project.titleAr : project.titleEn}
            </h2>
            <p className="text-base text-[#6B6057] dark:text-[#B8AEA3] leading-relaxed">
              {isAr ? project.scopeSummaryAr : project.scopeSummaryEn}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-y border-[#1F1A16]/14 dark:border-[#F3EADD]/14 py-5">
            <div className="space-y-1">
              <p className="text-xs text-[#6B6057] dark:text-[#B8AEA3]">
                {copy.projects.colValue}
              </p>
              <p dir="ltr" className="text-2xl font-light tabular-nums text-[#1F1A16] dark:text-[#F3EADD]">
                {formatAedAmount(project.amountAed)}
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-xs text-[#6B6057] dark:text-[#B8AEA3]">
                {copy.projects.includedElements}
              </p>
              <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-sm font-medium text-[#1F1A16] dark:text-[#F3EADD]">
                {project.scopes.map((scope) => (
                  <li key={scope} className="inline-flex items-center gap-1.5">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 bg-[#C2491D] dark:bg-[#E8845C]"
                    />
                    <span>
                      {isAr
                        ? PROJECT_SCOPE_LABELS[scope].ar
                        : PROJECT_SCOPE_LABELS[scope].en}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <ActionLink
              href={`${getLocalizedPath('/contact', lang)}?project=${project.id}`}
              isAr={isAr}
              variant="primary"
            >
              {copy.projects.similarBtn}
            </ActionLink>
            <button
              type="button"
              onClick={onClose}
              className="min-h-[48px] inline-flex items-center rounded-[12px] border border-[#1F1A16]/18 dark:border-[#F3EADD]/20 px-6 py-3 text-sm font-semibold hover:border-[#C2491D] dark:hover:border-[#E8845C] transition-colors cursor-pointer"
            >
              {copy.projects.close}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
