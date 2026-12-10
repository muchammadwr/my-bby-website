interface BackToTopProps {
  visible: boolean;
}

export function BackToTop({ visible }: BackToTopProps) {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      id="backToTop"
      onClick={handleScrollToTop}
      aria-label="Back to top"
      title="Back to Top"
      className={`fixed right-[24px] bottom-[24px] z-[900] w-[46px] h-[46px] rounded-full bg-[var(--text-primary)] text-[var(--bg-primary)] dark:bg-[var(--accent-primary)] dark:text-[#081525] shadow-[var(--shadow-hover)] flex items-center justify-center transition-[opacity,visibility,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[3px] ${
        visible
          ? 'opacity-100 visible translate-y-0'
          : 'opacity-0 invisible translate-y-[12px]'
      }`}
    >
      <svg
        className="w-[20px] h-[20px]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="m18 15-6-6-6 6" />
      </svg>
    </button>
  );
}
