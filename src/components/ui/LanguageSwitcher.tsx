import type { Language } from '../../types/portfolio';

interface LanguageSwitcherProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  ariaLabel: string;
}

function UkFlagIcon() {
  return (
    <svg
      className="w-[15px] h-[11px] rounded-[2px] shrink-0 shadow-[0_0_0_0.5px_rgba(0,0,0,0.12)]"
      viewBox="0 0 60 40"
      aria-hidden="true"
    >
      <clipPath id="ukFlagClip">
        <rect width="60" height="40" rx="4" />
      </clipPath>
      <g clipPath="url(#ukFlagClip)">
        <rect width="60" height="40" fill="#012169" />
        <path d="M0 0L60 40M60 0L0 40" stroke="#FFFFFF" strokeWidth="8" />
        <path d="M0 0L60 40M60 0L0 40" stroke="#C8102E" strokeWidth="4" />
        <path d="M30 0V40M0 20H60" stroke="#FFFFFF" strokeWidth="12" />
        <path d="M30 0V40M0 20H60" stroke="#C8102E" strokeWidth="7" />
      </g>
    </svg>
  );
}

function IndonesiaFlagIcon() {
  return (
    <svg
      className="w-[15px] h-[11px] rounded-[2px] shrink-0 shadow-[0_0_0_0.5px_rgba(0,0,0,0.12)]"
      viewBox="0 0 60 40"
      aria-hidden="true"
    >
      <clipPath id="idFlagClip">
        <rect width="60" height="40" rx="4" />
      </clipPath>
      <g clipPath="url(#idFlagClip)">
        <rect width="60" height="20" fill="#CE1126" />
        <rect y="20" width="60" height="20" fill="#FFFFFF" />
      </g>
    </svg>
  );
}

export function LanguageSwitcher({
  language,
  onChangeLanguage,
  ariaLabel,
}: LanguageSwitcherProps) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className="inline-flex items-center p-[3px] rounded-full bg-[var(--bg-secondary)] border border-[var(--border-subtle)]"
    >
      <button
        type="button"
        onClick={() => onChangeLanguage('en')}
        aria-pressed={language === 'en'}
        title="English (UK)"
        className={`hover-smooth inline-flex items-center gap-[5px] py-[5px] px-[10px] max-[540px]:px-[8px] rounded-full text-[0.76rem] font-bold tracking-[0.03em] ${
          language === 'en'
            ? 'bg-[var(--bg-card)] text-[var(--text-primary)] shadow-[0_2px_8px_-2px_rgba(36,33,43,0.16)]'
            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[rgba(167,139,250,0.12)]'
        }`}
      >
        <UkFlagIcon />
        <span>EN</span>
      </button>

      <button
        type="button"
        onClick={() => onChangeLanguage('id')}
        aria-pressed={language === 'id'}
        title="Bahasa Indonesia"
        className={`hover-smooth inline-flex items-center gap-[5px] py-[5px] px-[10px] max-[540px]:px-[8px] rounded-full text-[0.76rem] font-bold tracking-[0.03em] ${
          language === 'id'
            ? 'bg-[var(--bg-card)] text-[var(--text-primary)] shadow-[0_2px_8px_-2px_rgba(36,33,43,0.16)]'
            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[rgba(167,139,250,0.12)]'
        }`}
      >
        <IndonesiaFlagIcon />
        <span>ID</span>
      </button>
    </div>
  );
}
