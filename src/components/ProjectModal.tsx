import { useEffect } from 'react';
import type { ProjectItem } from '../types/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  const isOpen = project !== null;
  const hasValidLiveUrl = Boolean(project?.liveUrl && project.liveUrl !== '#');

  return (
    <div
      id="projectModal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalTitle"
      aria-hidden={!isOpen}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      className={`fixed inset-0 z-[2000] bg-[rgba(8,21,37,0.65)] backdrop-blur-[6px] items-center justify-center p-[20px] max-[540px]:p-[16px] ${
        isOpen ? 'flex' : 'hidden'
      }`}
    >
      {project && (
        <div className="animate-modal-fade-in relative w-full max-w-[580px] max-h-[85dvh] bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-[28px] max-[540px]:rounded-[20px] p-[34px] max-[540px]:py-[24px] max-[540px]:px-[20px] overflow-y-auto shadow-[var(--shadow-hover)]">
          <button
            type="button"
            id="modalClose"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute top-[20px] right-[20px] max-[540px]:sticky max-[540px]:top-0 max-[540px]:float-right max-[540px]:mb-[8px] max-[540px]:z-10 max-[540px]:shadow-[var(--shadow-soft)] w-[38px] h-[38px] rounded-full bg-[var(--bg-secondary)] text-[var(--text-primary)] flex items-center justify-center"
          >
            <svg
              className="w-[18px] h-[18px]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          <div>
            <span
              id="modalCategory"
              className="inline-block text-[0.75rem] font-bold uppercase tracking-[0.08em] text-[var(--accent-primary-deep)] mb-[8px]"
            >
              {project.category}
            </span>
            <h3
              id="modalTitle"
              className="text-[1.45rem] max-[540px]:text-[1.25rem] font-extrabold mb-[16px] pr-[32px] max-[540px]:pr-0 max-[540px]:clear-both"
            >
              {project.title}
            </h3>
          </div>

          <div>
            <p
              id="modalSummary"
              className="text-[var(--text-secondary)] text-[0.96rem] mb-[22px]"
            >
              {project.summary}
            </p>

            <div className="mb-[20px]">
              <h4 className="text-[0.92rem] font-bold mb-[10px]">
                Scope &amp; Key Deliverables
              </h4>
              <ul
                id="modalDeliverables"
                className="flex flex-col gap-[8px]"
              >
                {project.deliverables.map((item) => (
                  <li
                    key={item}
                    className="relative pl-[18px] text-[0.9rem] text-[var(--text-secondary)] before:content-[''] before:absolute before:left-0 before:top-[9px] before:w-[7px] before:h-[7px] before:rounded-full before:bg-[var(--accent-secondary)]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-[20px]">
              <h4 className="text-[0.92rem] font-bold mb-[10px]">
                Tools &amp; Competencies Applied
              </h4>
              <div id="modalTools" className="flex flex-wrap gap-[8px]">
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="text-[0.8rem] font-semibold py-[5px] px-[12px] rounded-full bg-[rgba(167,139,250,0.16)] text-[var(--accent-primary-deep)]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-[26px] pt-[20px] border-t border-[var(--border-card)] flex flex-wrap gap-[12px]">
              <a
                href={hasValidLiveUrl ? project.liveUrl : '#'}
                id="modalLiveLink"
                target="_blank"
                rel="noopener noreferrer"
                aria-disabled={!hasValidLiveUrl || undefined}
                className={`group w-full inline-flex items-center justify-center gap-[10px] py-[14px] px-[28px] rounded-full font-semibold text-[0.96rem] bg-[var(--text-primary)] text-[var(--bg-primary)] shadow-[0_10px_24px_-6px_rgba(36,33,43,0.25)] dark:bg-[var(--accent-primary)] dark:text-[#081525] dark:shadow-[0_10px_26px_-6px_rgba(185,160,255,0.35)] transition-[transform,box-shadow,background-color,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[2px] hover:shadow-[0_16px_30px_-8px_rgba(124,92,230,0.35)] ${
                  !hasValidLiveUrl ? 'opacity-55 pointer-events-none' : ''
                }`}
              >
                <span id="modalLiveLabel">
                  {project.liveLabel || 'View Project Details'}
                </span>
                <svg
                  className="w-[18px] h-[18px] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[3px]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
