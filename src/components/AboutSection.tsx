import { ABOUT_CARDS } from '../data/portfolioData';
import type { AboutCardItem, AccentTone } from '../types/portfolio';
import { Reveal } from './Reveal';

const TONE_CLASSES: Record<AccentTone, string> = {
  lavender: 'bg-[rgba(167,139,250,0.26)] text-[var(--accent-primary-deep)]',
  mint: 'bg-[rgba(184,235,216,0.45)] text-[var(--accent-secondary-deep)]',
  pink: 'bg-[rgba(246,217,232,0.58)] text-[var(--accent-highlight-deep)]',
};

function AboutCardIcon({ type }: { type: AboutCardItem['icon'] }) {
  switch (type) {
    case 'academic':
      return (
        <svg
          className="w-[19px] h-[19px]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
          <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
        </svg>
      );
    case 'interests':
      return (
        <svg
          className="w-[19px] h-[19px]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      );
    case 'values':
      return (
        <svg
          className="w-[19px] h-[19px]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      );
  }
}

export function AboutSection() {
  return (
    <section
      className="py-[96px] max-[540px]:py-[72px] relative"
      id="about"
    >
      <div className="w-full max-w-[1200px] mx-auto px-[24px] max-[540px]:px-[18px] grid grid-cols-[0.95fr_1.05fr] max-[1024px]:grid-cols-1 items-center gap-[60px] max-[1024px]:gap-[44px]">
        {/* Left Column: Editorial Workspace Visual + Floating Highlight */}
        <Reveal>
          <div className="relative bg-[linear-gradient(145deg,rgba(167,139,250,0.16)_0%,rgba(184,235,216,0.22)_100%)] border border-[var(--border-subtle)] rounded-[28px] p-[32px] max-[540px]:p-[20px]">
            <div aria-hidden="true">
              <div className="bg-[var(--bg-card)] border border-[var(--border-card)] rounded-[20px] p-[24px] shadow-[var(--shadow-soft)]">
                <div className="flex items-center justify-between mb-[20px] pb-[14px] border-b border-[var(--border-card)]">
                  <div className="flex gap-[6px]">
                    <span className="w-[10px] h-[10px] rounded-full bg-[#f6d9e8]" />
                    <span className="w-[10px] h-[10px] rounded-full bg-[#b8ebd8]" />
                    <span className="w-[10px] h-[10px] rounded-full bg-[#a78bfa]" />
                  </div>
                  <span className="text-[0.78rem] font-bold text-[var(--text-secondary)]">
                    Structured Financial Clarity
                  </span>
                </div>

                <div className="flex flex-col gap-[12px] mb-[22px]">
                  <div className="flex items-center justify-between gap-[12px] px-[4px] py-0 bg-transparent text-[0.75rem] font-bold uppercase tracking-[0.06em] text-[var(--text-secondary)] max-[540px]:flex-col max-[540px]:items-start max-[540px]:gap-[6px]">
                    <span>Account Classification</span>
                    <span>Verification</span>
                  </div>
                  <div className="flex items-center justify-between gap-[12px] py-[11px] px-[14px] bg-[var(--bg-secondary)] rounded-[12px] text-[0.88rem] font-medium max-[540px]:flex-col max-[540px]:items-start max-[540px]:gap-[6px]">
                    <span>General Ledger &amp; Journal Entries</span>
                    <span className="text-[0.74rem] font-bold py-[4px] px-[10px] rounded-full whitespace-nowrap bg-[rgba(184,235,216,0.35)] text-[var(--accent-secondary-deep)]">
                      Reconciled
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-[12px] py-[11px] px-[14px] bg-[var(--bg-secondary)] rounded-[12px] text-[0.88rem] font-medium max-[540px]:flex-col max-[540px]:items-start max-[540px]:gap-[6px]">
                    <span>Statement of Financial Position</span>
                    <span className="text-[0.74rem] font-bold py-[4px] px-[10px] rounded-full whitespace-nowrap bg-[rgba(167,139,250,0.2)] text-[var(--accent-primary-deep)]">
                      Balanced
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-[12px] py-[11px] px-[14px] bg-[var(--bg-secondary)] rounded-[12px] text-[0.88rem] font-medium max-[540px]:flex-col max-[540px]:items-start max-[540px]:gap-[6px]">
                    <span>Cash Flow &amp; Budget Review</span>
                    <span className="text-[0.74rem] font-bold py-[4px] px-[10px] rounded-full whitespace-nowrap bg-[rgba(246,217,232,0.48)] text-[var(--accent-highlight-deep)]">
                      Structured
                    </span>
                  </div>
                </div>

                <div className="h-[74px] flex items-end gap-[12px] pt-[10px] border-t border-dashed border-[var(--border-subtle)]">
                  <div
                    className="flex-1 bg-[rgba(167,139,250,0.25)] rounded-[8px_8px_4px_4px]"
                    style={{ height: '44%' }}
                  />
                  <div
                    className="flex-1 bg-[rgba(167,139,250,0.25)] rounded-[8px_8px_4px_4px]"
                    style={{ height: '68%' }}
                  />
                  <div
                    className="flex-1 bg-[var(--accent-primary)] rounded-[8px_8px_4px_4px]"
                    style={{ height: '88%' }}
                  />
                  <div
                    className="flex-1 bg-[rgba(167,139,250,0.25)] rounded-[8px_8px_4px_4px]"
                    style={{ height: '60%' }}
                  />
                  <div
                    className="flex-1 bg-[var(--accent-secondary)] rounded-[8px_8px_4px_4px]"
                    style={{ height: '78%' }}
                  />
                </div>
              </div>
            </div>

            <div className="mt-[18px] bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-[20px] py-[14px] px-[18px] inline-flex items-center gap-[14px] shadow-[var(--shadow-soft)]">
              <div
                className="w-[42px] h-[42px] rounded-[12px] bg-[rgba(167,139,250,0.18)] text-[var(--accent-primary-deep)] flex items-center justify-center shrink-0"
                aria-hidden="true"
              >
                <svg
                  className="w-[22px] h-[22px]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </div>
              <div>
                <span className="block text-[0.76rem] text-[var(--text-secondary)] font-semibold">
                  Universitas Terbuka (Indonesia Open University)
                </span>
                <strong className="font-heading text-[0.98rem] font-bold">
                  Bachelor of Accounting
                </strong>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Right Column: Narrative & 3 Info Cards */}
        <Reveal>
          <span className="inline-block text-[0.78rem] font-bold tracking-[0.12em] uppercase text-[var(--accent-primary-deep)] bg-[rgba(167,139,250,0.14)] py-[6px] px-[14px] rounded-full mb-[14px]">
            ABOUT ME
          </span>
          <h2 className="text-[clamp(2rem,3.6vw,2.75rem)] font-extrabold mb-[16px]">
            More Than Numbers, Creating{' '}
            <span className="text-gradient">Financial Clarity.</span>
          </h2>

          <p className="text-[var(--text-secondary)] mb-[16px] text-[1.02rem]">
            I am <strong className="text-[var(--text-primary)]">Nasrul Hayati</strong>
            , an accounting and finance professional with an academic foundation
            in the Bachelor of Accounting program at{' '}
            <strong className="text-[var(--text-primary)]">
              Universitas Terbuka (Indonesia Open University)
            </strong>
            . My work centers on organizing financial records with precision,
            preparing reliable reports, and supporting transparent business
            administration.
          </p>
          <p className="text-[var(--text-secondary)] mb-[16px] text-[1.02rem]">
            I believe that well-structured accounting goes beyond
            compliance—it provides clarity that empowers sound operational and
            strategic decisions. By combining methodical bookkeeping with
            data-driven financial analysis, I aim to turn raw figures into
            clear, actionable narratives.
          </p>

          <div className="grid grid-cols-3 max-[540px]:grid-cols-1 gap-[16px] mt-[28px]">
            {ABOUT_CARDS.map((card) => (
              <article
                key={card.id}
                className="bg-[var(--bg-card)] border border-[var(--border-card)] rounded-[20px] py-[20px] px-[18px] shadow-[var(--shadow-soft)] transition-[transform,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[4px] hover:border-[var(--border-subtle)] hover:shadow-[var(--shadow-hover)]"
              >
                <div
                  className={`w-[38px] h-[38px] rounded-[10px] flex items-center justify-center mb-[14px] ${TONE_CLASSES[card.tone]}`}
                  aria-hidden="true"
                >
                  <AboutCardIcon type={card.icon} />
                </div>
                <h3 className="text-[0.98rem] font-bold mb-[8px]">
                  {card.title}
                </h3>
                <p className="text-[0.85rem] text-[var(--text-secondary)] leading-[1.55]">
                  {card.description}
                </p>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
