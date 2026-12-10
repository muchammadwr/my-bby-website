import { Reveal } from './Reveal';

export function HeroSection() {
  return (
    <section
      className="relative pt-[64px] pb-[84px] max-[820px]:pt-[44px] max-[820px]:pb-[68px]"
      id="home"
    >
      <div className="w-full max-w-[1200px] mx-auto px-[24px] max-[540px]:px-[18px] grid grid-cols-[1.12fr_0.88fr] max-[1024px]:grid-cols-2 max-[820px]:grid-cols-1 max-[820px]:text-center items-center gap-[56px] max-[1024px]:gap-[36px] max-[820px]:gap-[48px]">
        {/* Left Column */}
        <Reveal>
          <div className="inline-flex items-center gap-[10px] py-[8px] px-[16px] rounded-full bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[0.78rem] font-bold tracking-[0.09em] text-[var(--accent-primary-deep)] mb-[22px]">
            <span
              className="w-[8px] h-[8px] rounded-full bg-[var(--accent-primary)] shadow-[0_0_0_4px_rgba(167,139,250,0.25)]"
              aria-hidden="true"
            />
            <span>ACCOUNTING &amp; FINANCE PROFESSIONAL</span>
          </div>

          <h1 className="text-[clamp(2.45rem,4.6vw,3.75rem)] font-extrabold leading-[1.13] mb-[22px]">
            Turning <span className="text-gradient">Financial Data</span> Into
            Meaningful{' '}
            <span className="text-highlight-underline">Business Insights.</span>
          </h1>

          <p className="text-[1.08rem] text-[var(--text-secondary)] max-w-[56ch] mb-[32px] max-[820px]:mx-auto">
            Hello, I&apos;m{' '}
            <strong className="text-[var(--text-primary)] font-semibold">
              Nasrul Hayati
            </strong>
            . I have an academic background in Accounting from Universitas
            Terbuka (Indonesia Open University), with an interest in financial
            reporting, accounting operations, and financial analysis. I enjoy
            transforming financial information into accurate reports and
            meaningful insights.
          </p>

          <div className="flex flex-wrap gap-[14px] mb-[32px] max-[820px]:justify-center max-[540px]:flex-col max-[540px]:w-full">
            <a
              href="#portfolio"
              className="group inline-flex items-center justify-center gap-[10px] py-[14px] px-[28px] rounded-full font-semibold text-[0.96rem] bg-[var(--text-primary)] text-[var(--bg-primary)] shadow-[0_10px_24px_-6px_rgba(36,33,43,0.25)] dark:bg-[var(--accent-primary)] dark:text-[#081525] dark:shadow-[0_10px_26px_-6px_rgba(185,160,255,0.35)] transition-[transform,box-shadow,background-color,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[2px] hover:shadow-[0_16px_30px_-8px_rgba(124,92,230,0.35)] max-[540px]:w-full"
            >
              <span>Explore My Portfolio</span>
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
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-[10px] py-[14px] px-[28px] rounded-full font-semibold text-[0.96rem] bg-[var(--bg-card)] text-[var(--text-primary)] border-[1.5px] border-[var(--border-subtle)] shadow-[var(--shadow-soft)] transition-[transform,box-shadow,background-color,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[2px] hover:border-[var(--accent-primary)] max-[540px]:w-full"
            >
              <span>Get In Touch</span>
            </a>
          </div>

          <div
            className="flex flex-wrap gap-[10px] max-[820px]:justify-center"
            aria-label="Core Specialties"
          >
            <span className="text-[0.84rem] font-semibold py-[6px] px-[14px] rounded-full bg-[rgba(167,139,250,0.16)] text-[var(--accent-primary-deep)]">
              Financial Reporting
            </span>
            <span className="text-[0.84rem] font-semibold py-[6px] px-[14px] rounded-full bg-[rgba(184,235,216,0.34)] text-[var(--accent-secondary-deep)]">
              Bookkeeping
            </span>
            <span className="text-[0.84rem] font-semibold py-[6px] px-[14px] rounded-full bg-[rgba(246,217,232,0.45)] text-[var(--accent-highlight-deep)]">
              Business Administration
            </span>
          </div>
        </Reveal>

        {/* Right Column: Portrait Composition with Floating Overlapping Cards */}
        <Reveal className="flex justify-center">
          <div className="relative w-full max-w-[410px] p-[18px] max-[540px]:p-[8px] max-[540px]:flex max-[540px]:flex-col max-[540px]:gap-[12px]">
            <div
              className="absolute top-[10px] right-[6px] bottom-[22px] left-[22px] bg-[linear-gradient(155deg,var(--accent-primary)_0%,var(--accent-secondary)_65%,var(--accent-highlight)_100%)] rounded-[42%_58%_48%_52%/44%_46%_54%_56%] opacity-[0.38] dark:opacity-[0.24] z-0"
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 border-[1.5px] border-dashed border-[var(--accent-primary)] rounded-[50%_50%_44%_56%/54%_44%_56%_46%] opacity-[0.45] z-0"
              aria-hidden="true"
            />

            <figure className="relative z-[1] rounded-[28px] overflow-hidden bg-[var(--bg-card)] border-4 border-[var(--bg-card)] shadow-[var(--shadow-hover)]">
              <div className="relative">
                <img
                  src="/assets/images/haya.png"
                  alt="Portrait of Nasrul Hayati"
                  className="block max-w-full w-full"
                />
              </div>
            </figure>

            {/* Floating Card 1: Education */}
            <div className="absolute z-[2] top-[28px] -left-[34px] max-[1024px]:-left-[12px] max-[540px]:static max-[540px]:w-full max-[540px]:text-left bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-[20px] py-[12px] px-[16px] flex items-center gap-[12px] shadow-[var(--shadow-soft)] transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[4px] hover:shadow-[var(--shadow-hover)]">
              <div
                className="w-[40px] h-[40px] rounded-[12px] flex items-center justify-center shrink-0 bg-[rgba(167,139,250,0.26)] text-[var(--accent-primary-deep)]"
                aria-hidden="true"
              >
                <svg
                  className="w-[20px] h-[20px]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                  <path d="M6 12v5c3 3 9 3 12 0v-5" />
                </svg>
              </div>
              <div>
                <span className="block text-[0.72rem] font-semibold uppercase tracking-[0.06em] text-[var(--text-secondary)]">
                  Education
                </span>
                <strong className="block font-heading text-[0.92rem] font-bold text-[var(--text-primary)]">
                  Bachelor of Accounting
                </strong>
              </div>
            </div>

            {/* Floating Card 2: Focus */}
            <div className="absolute z-[2] bottom-[84px] -right-[32px] max-[1024px]:-right-[12px] max-[540px]:static max-[540px]:w-full max-[540px]:text-left bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-[20px] py-[12px] px-[16px] flex items-center gap-[12px] shadow-[var(--shadow-soft)] transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[4px] hover:shadow-[var(--shadow-hover)]">
              <div
                className="w-[40px] h-[40px] rounded-[12px] flex items-center justify-center shrink-0 bg-[rgba(184,235,216,0.45)] text-[var(--accent-secondary-deep)]"
                aria-hidden="true"
              >
                <svg
                  className="w-[20px] h-[20px]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="3" width="18" height="18" rx="3" />
                  <path d="M7 15v-4M12 15V8M17 15v-6" />
                </svg>
              </div>
              <div>
                <span className="block text-[0.72rem] font-semibold uppercase tracking-[0.06em] text-[var(--text-secondary)]">
                  Focus
                </span>
                <strong className="block font-heading text-[0.92rem] font-bold text-[var(--text-primary)]">
                  Accounting &amp; Finance
                </strong>
              </div>
            </div>

            {/* Floating Card 3: Interest */}
            <div className="absolute z-[2] -bottom-[12px] left-[16px] max-[540px]:static max-[540px]:w-full max-[540px]:text-left bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-[20px] py-[12px] px-[16px] flex items-center gap-[12px] shadow-[var(--shadow-soft)] transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[4px] hover:shadow-[var(--shadow-hover)]">
              <div
                className="w-[40px] h-[40px] rounded-[12px] flex items-center justify-center shrink-0 bg-[rgba(246,217,232,0.58)] text-[var(--accent-highlight-deep)]"
                aria-hidden="true"
              >
                <svg
                  className="w-[20px] h-[20px]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 3v18h18" />
                  <path d="m19 9-5 5-4-4-3 3" />
                </svg>
              </div>
              <div>
                <span className="block text-[0.72rem] font-semibold uppercase tracking-[0.06em] text-[var(--text-secondary)]">
                  Interest
                </span>
                <strong className="block font-heading text-[0.92rem] font-bold text-[var(--text-primary)]">
                  Financial Analysis
                </strong>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
