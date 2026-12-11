import type { PortfolioContent } from '../../data';
import type { HighlightItem } from '../../types/portfolio';
import { Reveal } from '../ui/Reveal';

interface HighlightsSectionProps {
  content: PortfolioContent;
}

function HighlightIcon({ type }: { type: HighlightItem['icon'] }) {
  switch (type) {
    case 'reporting':
      return (
        <svg
          className="w-[17px] h-[17px]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="8" y1="13" x2="16" y2="13" />
          <line x1="8" y1="17" x2="16" y2="17" />
        </svg>
      );
    case 'bookkeeping':
      return (
        <svg
          className="w-[17px] h-[17px]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
        </svg>
      );
    case 'analysis':
      return (
        <svg
          className="w-[17px] h-[17px]"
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
    case 'operations':
      return (
        <svg
          className="w-[17px] h-[17px]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="4" y="2" width="16" height="20" rx="2" />
          <line x1="8" y1="6" x2="16" y2="6" />
          <line x1="8" y1="10" x2="10" y2="10" />
          <line x1="14" y1="10" x2="16" y2="10" />
          <line x1="8" y1="14" x2="10" y2="14" />
          <line x1="14" y1="14" x2="16" y2="14" />
          <line x1="8" y1="18" x2="16" y2="18" />
        </svg>
      );
    case 'admin':
      return (
        <svg
          className="w-[17px] h-[17px]"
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

export function HighlightsSection({ content }: HighlightsSectionProps) {
  const { highlights } = content;

  return (
    <section className="pt-[12px] pb-[36px]" aria-label={highlights.ariaLabel}>
      <div className="w-full max-w-[1200px] mx-auto px-[24px] max-[540px]:px-[18px]">
        <Reveal className="bg-[var(--highlights-bar-bg)] text-[var(--highlights-bar-text)] rounded-[28px] py-[26px] px-[32px] max-[540px]:py-[22px] max-[540px]:px-[20px] flex flex-wrap items-center justify-between max-[820px]:justify-center max-[540px]:flex-col max-[540px]:items-stretch gap-[18px] max-[540px]:gap-[10px] border border-[var(--border-subtle)] shadow-[var(--shadow-soft)]">
          {highlights.items.map((item) => (
            <div
              key={item.id}
              className="hover-smooth inline-flex items-center gap-[12px] py-[8px] px-[14px] rounded-full font-heading font-semibold text-[0.95rem] hover:-translate-y-[2px] hover:bg-[rgba(185,160,255,0.14)]"
            >
              <span
                className="w-[34px] h-[34px] rounded-full bg-[rgba(185,160,255,0.18)] text-[#b9a0ff] inline-flex items-center justify-center"
                aria-hidden="true"
              >
                <HighlightIcon type={item.icon} />
              </span>
              <span>{item.label}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
