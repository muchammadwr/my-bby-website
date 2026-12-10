import { EXPERTISE_ITEMS } from '../data/portfolioData';
import type { AccentTone, ExpertiseItem } from '../types/portfolio';
import { Reveal } from './Reveal';

const TONE_CLASSES: Record<AccentTone, string> = {
  lavender: 'bg-[rgba(167,139,250,0.26)] text-[var(--accent-primary-deep)]',
  mint: 'bg-[rgba(184,235,216,0.45)] text-[var(--accent-secondary-deep)]',
  pink: 'bg-[rgba(246,217,232,0.58)] text-[var(--accent-highlight-deep)]',
};

function ExpertiseIcon({ type }: { type: ExpertiseItem['icon'] }) {
  switch (type) {
    case 'accounting':
      return (
        <svg
          className="w-[24px] h-[24px]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
          <path d="M8 7h6" />
          <path d="M8 11h8" />
        </svg>
      );
    case 'reporting':
      return (
        <svg
          className="w-[24px] h-[24px]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <path d="M8 13h8" />
          <path d="M8 17h5" />
        </svg>
      );
    case 'analysis':
      return (
        <svg
          className="w-[24px] h-[24px]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="18" y1="20" x2="18" y2="10" />
          <line x1="12" y1="20" x2="12" y2="4" />
          <line x1="6" y1="20" x2="6" y2="14" />
        </svg>
      );
    case 'bookkeeping':
      return (
        <svg
          className="w-[24px] h-[24px]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="9 11 12 14 22 4" />
          <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
        </svg>
      );
    case 'excel':
      return (
        <svg
          className="w-[24px] h-[24px]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
          <line x1="3" y1="9" x2="21" y2="9" />
          <line x1="3" y1="15" x2="21" y2="15" />
          <line x1="9" y1="3" x2="9" y2="21" />
          <line x1="15" y1="3" x2="15" y2="21" />
        </svg>
      );
    case 'admin':
      return (
        <svg
          className="w-[24px] h-[24px]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        </svg>
      );
  }
}

export function ExpertiseSection() {
  return (
    <section
      className="py-[96px] max-[540px]:py-[72px] relative bg-[var(--bg-secondary)] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
      id="expertise"
    >
      <div className="w-full max-w-[1200px] mx-auto px-[24px] max-[540px]:px-[18px]">
        <Reveal className="max-w-[660px] mx-auto mb-[56px] text-center">
          <span className="inline-block text-[0.78rem] font-bold tracking-[0.12em] uppercase text-[var(--accent-primary-deep)] bg-[rgba(167,139,250,0.14)] py-[6px] px-[14px] rounded-full mb-[14px]">
            CAPABILITIES
          </span>
          <h2 className="text-[clamp(2rem,3.6vw,2.75rem)] font-extrabold mb-[16px]">
            Areas of <span className="text-gradient">Expertise.</span>
          </h2>
          <p className="text-[var(--text-secondary)] text-[1.05rem]">
            Core competencies across accounting operations, financial reporting,
            spreadsheet management, and business administration.
          </p>
        </Reveal>

        <div className="grid grid-cols-3 max-[1024px]:grid-cols-2 max-[540px]:grid-cols-1 gap-[24px]">
          {EXPERTISE_ITEMS.map((item) => (
            <Reveal key={item.id}>
              <article className="h-full bg-[var(--bg-card)] border border-[var(--border-card)] rounded-[28px] py-[30px] px-[28px] shadow-[var(--shadow-soft)] transition-[transform,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[6px] hover:border-[var(--accent-primary)] hover:shadow-[var(--shadow-hover)]">
                <div
                  className={`w-[52px] h-[52px] rounded-[16px] flex items-center justify-center mb-[20px] ${TONE_CLASSES[item.tone]}`}
                  aria-hidden="true"
                >
                  <ExpertiseIcon type={item.icon} />
                </div>
                <h3 className="text-[1.2rem] font-bold mb-[10px]">
                  {item.title}
                </h3>
                <p className="text-[0.92rem] text-[var(--text-secondary)] mb-[18px]">
                  {item.description}
                </p>
                <ul className="flex flex-col gap-[8px] pt-[16px] border-t border-[var(--border-card)]">
                  {item.skills.map((skill) => (
                    <li
                      key={skill}
                      className="relative pl-[18px] text-[0.9rem] font-medium text-[var(--text-primary)] before:content-[''] before:absolute before:left-0 before:top-[9px] before:w-[7px] before:h-[7px] before:rounded-full before:bg-[var(--accent-primary)]"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
