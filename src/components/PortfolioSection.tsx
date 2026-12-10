import type { KeyboardEvent, MouseEvent } from 'react';
import { PROJECTS } from '../data/portfolioData';
import type { AccentTone, ProjectItem } from '../types/portfolio';
import { Reveal } from './Reveal';

interface PortfolioSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const THUMB_BG: Record<AccentTone, string> = {
  lavender:
    'bg-[linear-gradient(135deg,rgba(167,139,250,0.28)_0%,rgba(246,217,232,0.35)_100%)]',
  mint: 'bg-[linear-gradient(135deg,rgba(184,235,216,0.42)_0%,rgba(167,139,250,0.22)_100%)]',
  pink: 'bg-[linear-gradient(135deg,rgba(246,217,232,0.48)_0%,rgba(184,235,216,0.32)_100%)]',
};

function ProjectMockup({ type }: { type: ProjectItem['mockupType'] }) {
  switch (type) {
    case 'ratio':
      return (
        <>
          <div className="h-[9px] rounded-[6px] w-[60%] bg-[rgba(167,139,250,0.35)]" />
          <div className="grid grid-cols-2 gap-[8px]">
            <div className="h-[32px] rounded-[8px] bg-[rgba(184,235,216,0.35)]" />
            <div className="h-[32px] rounded-[8px] bg-[rgba(184,235,216,0.35)]" />
          </div>
          <div className="h-[9px] rounded-[6px] w-[85%] bg-[var(--bg-secondary)]" />
        </>
      );
    case 'budget':
      return (
        <>
          <div className="h-[62px] flex items-end gap-[10px]">
            <span
              className="flex-1 rounded-[6px] bg-[var(--accent-primary)] opacity-75"
              style={{ height: '45%' }}
            />
            <span
              className="flex-1 rounded-[6px] bg-[var(--accent-primary)] opacity-75"
              style={{ height: '75%' }}
            />
            <span
              className="flex-1 rounded-[6px] bg-[var(--accent-primary)] opacity-75"
              style={{ height: '60%' }}
            />
            <span
              className="flex-1 rounded-[6px] bg-[var(--accent-primary)] opacity-75"
              style={{ height: '90%' }}
            />
          </div>
          <div className="h-[9px] rounded-[6px] w-[70%] bg-[var(--bg-secondary)]" />
        </>
      );
    case 'ledger':
      return (
        <>
          <div className="h-[9px] rounded-[6px] w-[50%] bg-[var(--bg-secondary)]" />
          <div className="flex flex-col gap-[7px]">
            <div className="h-[16px] rounded-[6px] bg-[var(--bg-secondary)]" />
            <div className="h-[16px] rounded-[6px] bg-[var(--bg-secondary)]" />
            <div className="h-[16px] rounded-[6px] bg-[var(--bg-secondary)]" />
          </div>
        </>
      );
  }
}

export function PortfolioSection({ onSelectProject }: PortfolioSectionProps) {
  const handleCardClick = (
    event: MouseEvent<HTMLElement>,
    project: ProjectItem
  ) => {
    event.preventDefault();
    onSelectProject(project);
  };

  const handleCardKeyDown = (
    event: KeyboardEvent<HTMLElement>,
    project: ProjectItem
  ) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSelectProject(project);
    }
  };

  return (
    <section
      className="py-[96px] max-[540px]:py-[72px] relative"
      id="portfolio"
    >
      <div className="w-full max-w-[1200px] mx-auto px-[24px] max-[540px]:px-[18px]">
        <Reveal className="max-w-[660px] mx-auto mb-[56px] text-center">
          <span className="inline-block text-[0.78rem] font-bold tracking-[0.12em] uppercase text-[var(--accent-primary-deep)] bg-[rgba(167,139,250,0.14)] py-[6px] px-[14px] rounded-full mb-[14px]">
            PORTFOLIO
          </span>
          <h2 className="text-[clamp(2rem,3.6vw,2.75rem)] font-extrabold mb-[16px]">
            Selected <span className="text-gradient">Projects &amp; Work.</span>
          </h2>
          <p className="text-[var(--text-secondary)] text-[1.05rem]">
            Academic and applied accounting work samples showcasing structured
            financial templates, reporting cycles, and analyses.
          </p>
        </Reveal>

        {/* Simple 3-Column Portfolio Grid */}
        <div
          className="grid grid-cols-3 max-[820px]:grid-cols-2 max-[540px]:grid-cols-1 gap-[24px]"
          id="portfolioGrid"
        >
          {PROJECTS.map((project) => (
            <Reveal key={project.id}>
              <article
                className="group h-full bg-[var(--bg-card)] border border-[var(--border-card)] rounded-[28px] overflow-hidden shadow-[var(--shadow-soft)] flex flex-col cursor-pointer transition-[transform,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[6px] hover:border-[var(--accent-primary)] hover:shadow-[var(--shadow-hover)] focus-visible:-translate-y-[6px] focus-visible:border-[var(--accent-primary)] focus-visible:shadow-[var(--shadow-hover)] focus-visible:outline-none"
                data-project-id={project.id}
                tabIndex={0}
                role="button"
                aria-label={`Open details for ${project.title}`}
                onClick={(e) => handleCardClick(e, project)}
                onKeyDown={(e) => handleCardKeyDown(e, project)}
              >
                <div
                  className={`relative h-[190px] p-[20px] flex items-center justify-center overflow-hidden ${THUMB_BG[project.tone]}`}
                >
                  <div
                    className="w-[78%] h-[126px] bg-[var(--bg-card)] rounded-[14px] p-[16px] shadow-[0_12px_26px_-8px_rgba(36,33,43,0.14)] flex flex-col justify-center gap-[10px] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    aria-hidden="true"
                  >
                    <ProjectMockup type={project.mockupType} />
                  </div>
                </div>

                <div className="p-[24px] flex flex-col flex-1">
                  <h3 className="text-[1.15rem] font-bold mb-[10px]">
                    {project.title}
                  </h3>
                  <p className="text-[0.92rem] text-[var(--text-secondary)] mb-[20px] flex-1">
                    {project.cardDescription}
                  </p>
                  <a
                    href={`#${project.id}`}
                    className="inline-flex items-center gap-[8px] font-bold text-[0.94rem] text-[var(--accent-primary-deep)] self-start transition-[gap] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:gap-[12px]"
                    data-project-id={project.id}
                    onClick={(e) => handleCardClick(e, project)}
                  >
                    <span>View Project</span>
                    <svg
                      className="w-[17px] h-[17px]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
