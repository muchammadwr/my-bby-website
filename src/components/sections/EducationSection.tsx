import type { PortfolioContent } from '../../data';
import { Reveal } from '../ui/Reveal';

interface EducationSectionProps {
  content: PortfolioContent;
}

export function EducationSection({ content }: EducationSectionProps) {
  const { site, education } = content;

  return (
    <section
      className="py-[96px] max-[540px]:py-[72px] relative bg-[var(--bg-secondary)] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
      id="education"
    >
      <div className="w-full max-w-[1200px] mx-auto px-[24px] max-[540px]:px-[18px]">
        <Reveal className="max-w-[660px] mx-auto mb-[56px] text-center">
          <span className="inline-block text-[0.78rem] font-bold tracking-[0.12em] uppercase text-[var(--accent-primary-deep)] bg-[rgba(167,139,250,0.14)] py-[6px] px-[14px] rounded-full mb-[14px]">
            {education.eyebrow}
          </span>
          <h2 className="text-[clamp(2rem,3.6vw,2.75rem)] font-extrabold mb-[16px]">
            {education.heading.prefix}{' '}
            <span className="text-gradient">{education.heading.gradient}</span>
          </h2>
        </Reveal>

        <Reveal className="hover-smooth max-w-[920px] mx-auto bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-[28px] p-[40px] max-[820px]:py-[32px] max-[820px]:px-[24px] grid grid-cols-[auto_1fr] max-[820px]:grid-cols-1 max-[820px]:text-center gap-[36px] items-center shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-hover)]">
          <div
            className="relative flex items-center justify-center"
            aria-hidden="true"
          >
            <div className="w-[88px] h-[88px] rounded-[24px] bg-[linear-gradient(135deg,rgba(167,139,250,0.26)_0%,rgba(184,235,216,0.42)_100%)] text-[var(--accent-primary-deep)] flex items-center justify-center">
              <svg
                className="w-[42px] h-[42px]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                <path d="M6 12v5c3 3 9 3 12 0v-5" />
              </svg>
            </div>
          </div>

          <div>
            <div className="flex flex-wrap justify-between items-start max-[820px]:flex-col max-[820px]:items-center gap-[16px] mb-[24px] pb-[20px] border-b border-[var(--border-card)]">
              <div>
                <span className="inline-block text-[0.75rem] font-bold uppercase tracking-[0.08em] text-[var(--accent-secondary-deep)] mb-[6px]">
                  {education.levelLabel}
                </span>
                <h3 className="text-[1.55rem] font-extrabold mb-[4px]">
                  {site.education.institution}
                </h3>
                <p className="text-[1.05rem] font-semibold text-[var(--accent-primary-deep)]">
                  {site.education.degree}
                </p>
              </div>
              <div className="inline-flex items-center gap-[8px] py-[8px] px-[16px] rounded-full bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[0.85rem] font-semibold text-[var(--text-secondary)]">
                <svg
                  className="w-[16px] h-[16px] text-[var(--accent-primary-deep)]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                <span>
                  {education.graduationPrefix} {site.education.period}
                </span>
              </div>
            </div>

            <div>
              <h4 className="text-[0.95rem] font-bold mb-[14px]">
                {education.courseworkHeading}
              </h4>
              <div className="flex flex-wrap gap-[10px] max-[820px]:justify-center">
                {education.coursework.map((course) => (
                  <span
                    key={course}
                    className="hover-smooth text-[0.84rem] font-medium py-[7px] px-[14px] rounded-full bg-[var(--bg-secondary)] border border-[var(--border-card)] text-[var(--text-primary)] hover:-translate-y-[2px] hover:border-[var(--accent-primary)] hover:bg-[rgba(167,139,250,0.12)]"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
