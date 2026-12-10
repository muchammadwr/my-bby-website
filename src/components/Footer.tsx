import { CONTACT_INFO, NAV_ITEMS } from '../data/portfolioData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[var(--bg-secondary)] border-t border-[var(--border-card)] pt-[64px] pb-[32px]">
      <div className="w-full max-w-[1200px] mx-auto px-[24px] max-[540px]:px-[18px]">
        <div className="grid grid-cols-[1.4fr_1fr_1fr] max-[820px]:grid-cols-2 max-[540px]:grid-cols-1 gap-[40px] max-[540px]:gap-[28px] pb-[40px] border-b border-[var(--border-card)]">
          <div>
            <a
              href="#home"
              className="inline-flex items-center gap-[10px] font-heading font-extrabold text-[1.1rem]"
              aria-label="Nasrul Hayati Home"
            >
              <span className="w-[42px] h-[42px] bg-transparent inline-flex items-center justify-center shrink-0">
                <img
                  src="/assets/icons/nh.svg"
                  alt="NH Monogram Logo"
                  className="w-full h-full object-contain drop-shadow-[0_1px_2px_rgba(36,33,43,0.28)] dark:drop-shadow-[0_0_8px_rgba(212,175,55,0.25)]"
                />
              </span>
              <span className="max-[540px]:text-[1rem]">Nasrul Hayati</span>
            </a>
            <p className="mt-[16px] text-[var(--text-secondary)] text-[0.94rem] max-w-[36ch]">
              Accounting &amp; Finance Professional dedicated to accurate
              financial reporting, structured bookkeeping, and clear business
              insights.
            </p>
          </div>

          <div>
            <h4 className="text-[0.95rem] font-bold mb-[16px]">Navigation</h4>
            <ul className="flex flex-col gap-[10px]">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-[0.92rem] text-[var(--text-secondary)] transition-colors duration-200 hover:text-[var(--accent-primary-deep)]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[0.95rem] font-bold mb-[16px]">Connect</h4>
            <ul className="flex flex-col gap-[10px]">
              <li>
                <a
                  href={CONTACT_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[0.92rem] text-[var(--text-secondary)] transition-colors duration-200 hover:text-[var(--accent-primary-deep)]"
                >
                  LinkedIn Profile
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="text-[0.92rem] text-[var(--text-secondary)] transition-colors duration-200 hover:text-[var(--accent-primary-deep)]"
                >
                  {CONTACT_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-[24px] flex flex-wrap justify-between items-center max-[540px]:flex-col max-[540px]:text-center gap-[12px] text-[0.86rem] text-[var(--text-secondary)]">
          <p>
            &copy; <span id="currentYear">{currentYear}</span> Nasrul Hayati. All
            rights reserved.
          </p>
          <p>
            Bachelor of Accounting &bull; Universitas Terbuka (Indonesia Open
            University)
          </p>
        </div>
      </div>
    </footer>
  );
}
