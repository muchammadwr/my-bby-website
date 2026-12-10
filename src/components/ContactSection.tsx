import { useEffect, useRef, useState } from 'react';
import { CONTACT_INFO } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function ContactSection() {
  const [copyStatus, setCopyStatus] = useState<'Copy' | 'Copied!' | 'Select & Copy'>('Copy');
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopyStatus('Copied!');
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setCopyStatus('Copy');
      }, 2200);
    } catch {
      setCopyStatus('Select & Copy');
    }
  };

  return (
    <section
      className="py-[96px] max-[540px]:py-[72px] relative"
      id="contact"
    >
      <div className="w-full max-w-[1200px] mx-auto px-[24px] max-[540px]:px-[18px]">
        <Reveal className="relative overflow-hidden bg-[image:var(--cta-gradient)] border border-[var(--border-subtle)] rounded-[28px] py-[68px] px-[36px] max-[540px]:py-[48px] max-[540px]:px-[20px] text-center shadow-[var(--shadow-soft)]">
          <div
            className="absolute w-[280px] h-[280px] rounded-full blur-[70px] pointer-events-none opacity-50 bg-[var(--accent-primary)] -top-[100px] -left-[60px]"
            aria-hidden="true"
          />
          <div
            className="absolute w-[280px] h-[280px] rounded-full blur-[70px] pointer-events-none opacity-50 bg-[var(--accent-secondary)] -bottom-[100px] -right-[60px]"
            aria-hidden="true"
          />

          <div className="relative z-[1] max-w-[640px] mx-auto">
            <span className="inline-block text-[0.78rem] font-bold tracking-[0.12em] uppercase text-[var(--accent-primary-deep)] bg-[rgba(167,139,250,0.14)] py-[6px] px-[14px] rounded-full mb-[14px]">
              GET IN TOUCH
            </span>
            <h2 className="text-[clamp(1.95rem,3.6vw,2.7rem)] font-extrabold mb-[16px]">
              Let&apos;s Connect and Create Financial Value.
            </h2>
            <p className="text-[1.05rem] text-[var(--text-secondary)] mb-[32px]">
              I&apos;m always open to connecting with professionals, discussing
              opportunities, and exploring ways to contribute through accounting
              and financial insights.
            </p>

            <div className="flex flex-wrap justify-center gap-[14px] mb-[24px] max-[540px]:flex-col">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                id="emailBtn"
                className="group inline-flex items-center justify-center gap-[10px] py-[14px] px-[28px] rounded-full font-semibold text-[0.96rem] bg-[var(--text-primary)] text-[var(--bg-primary)] shadow-[0_10px_24px_-6px_rgba(36,33,43,0.25)] dark:bg-[var(--accent-primary)] dark:text-[#081525] dark:shadow-[0_10px_26px_-6px_rgba(185,160,255,0.35)] transition-[transform,box-shadow,background-color,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[2px] hover:shadow-[0_16px_30px_-8px_rgba(124,92,230,0.35)] max-[540px]:w-full"
              >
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
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <span>Email Me</span>
              </a>

              <a
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-[10px] py-[14px] px-[28px] rounded-full font-semibold text-[0.96rem] bg-[var(--bg-card)] text-[var(--text-primary)] border-[1.5px] border-[var(--border-subtle)] shadow-[var(--shadow-soft)] transition-[transform,box-shadow,background-color,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[2px] hover:border-[var(--accent-primary)] max-[540px]:w-full"
              >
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
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
                <span>Connect on LinkedIn</span>
              </a>
            </div>

            <div>
              <button
                type="button"
                id="copyEmailBtn"
                onClick={handleCopyEmail}
                data-email={CONTACT_INFO.email}
                title="Click to copy email address"
                className="inline-flex items-center gap-[12px] py-[8px] pr-[10px] pl-[18px] rounded-full bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[0.88rem] font-medium text-[var(--text-secondary)] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[var(--accent-primary)]"
              >
                <span id="emailDisplay">{CONTACT_INFO.email}</span>
                <span
                  id="copyStatus"
                  className="py-[4px] px-[12px] rounded-full bg-[rgba(167,139,250,0.18)] text-[var(--accent-primary-deep)] text-[0.76rem] font-bold"
                >
                  {copyStatus}
                </span>
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
