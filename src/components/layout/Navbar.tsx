import { useState } from 'react';
import type { PortfolioContent } from '../../data';
import type { Language, Theme } from '../../types/portfolio';
import { LanguageSwitcher } from '../ui/LanguageSwitcher';

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  activeSection: string;
  content: PortfolioContent;
}

export function Navbar({
  theme,
  onToggleTheme,
  language,
  onChangeLanguage,
  activeSection,
  content,
}: NavbarProps) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const { site, navItems, navbar } = content;
  const nextThemeLabel =
    theme === 'dark' ? navbar.switchToLight : navbar.switchToDark;

  return (
    <header className="sticky top-[16px] z-[1000] px-[16px]" id="top">
      <nav
        className="w-full max-w-[1120px] mx-auto bg-[var(--bg-glass)] backdrop-blur-[16px] border border-[var(--border-subtle)] rounded-full py-[10px] pr-[14px] pl-[22px] max-[540px]:pl-[16px] flex items-center justify-between shadow-[var(--shadow-nav)] transition-[background-color,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
        aria-label={navbar.ariaNav}
      >
        <a
          href="#home"
          className="hover-smooth inline-flex items-center gap-[10px] font-heading font-extrabold text-[1.1rem] hover:opacity-85"
          aria-label={navbar.homeAria}
        >
          <span className="w-[42px] h-[42px] bg-transparent inline-flex items-center justify-center shrink-0">
            <img
              src={site.assets.logo}
              alt={navbar.logoAlt}
              className="w-full h-full object-contain drop-shadow-[0_1px_2px_rgba(36,33,43,0.28)] dark:drop-shadow-[0_0_8px_rgba(212,175,55,0.25)]"
            />
          </span>
          <span className="max-[540px]:text-[1rem]">{site.brandName}</span>
        </a>

        <ul
          className="flex items-center gap-[6px] max-[900px]:hidden"
          id="navLinks"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  className={`hover-smooth py-[8px] px-[15px] rounded-full text-[0.92rem] hover:text-[var(--text-primary)] hover:bg-[rgba(167,139,250,0.16)] ${
                    isActive
                      ? 'text-[var(--text-primary)] bg-[rgba(167,139,250,0.16)] font-semibold'
                      : 'text-[var(--text-secondary)] font-medium'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-[8px]">
          <LanguageSwitcher
            language={language}
            onChangeLanguage={onChangeLanguage}
            ariaLabel={navbar.languageAria}
          />

          <button
            type="button"
            id="themeToggle"
            onClick={onToggleTheme}
            aria-label={nextThemeLabel}
            title={nextThemeLabel}
            className="hover-smooth w-[40px] h-[40px] rounded-full bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[var(--text-primary)] inline-flex items-center justify-center hover:rotate-[15deg] hover:bg-[rgba(167,139,250,0.2)]"
          >
            <svg
              className="w-[19px] h-[19px] hidden dark:block"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
            </svg>
            <svg
              className="w-[19px] h-[19px] block dark:hidden"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
            </svg>
          </button>

          <button
            type="button"
            id="mobileMenuBtn"
            onClick={() => setIsDrawerOpen((prev) => !prev)}
            aria-label={navbar.openMenu}
            aria-expanded={isDrawerOpen}
            aria-controls="mobileDrawer"
            className="hover-smooth hidden max-[900px]:inline-flex w-[40px] h-[40px] rounded-full bg-[var(--bg-secondary)] border border-[var(--border-subtle)] flex-col items-center justify-center gap-[4px] hover:bg-[rgba(167,139,250,0.2)]"
          >
            <span
              className={`w-[18px] h-[2px] bg-[var(--text-primary)] rounded-[2px] transition-[transform,opacity] duration-250 ease-in-out ${
                isDrawerOpen ? 'translate-y-[6px] rotate-45' : ''
              }`}
            />
            <span
              className={`w-[18px] h-[2px] bg-[var(--text-primary)] rounded-[2px] transition-[transform,opacity] duration-250 ease-in-out ${
                isDrawerOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`w-[18px] h-[2px] bg-[var(--text-primary)] rounded-[2px] transition-[transform,opacity] duration-250 ease-in-out ${
                isDrawerOpen ? '-translate-y-[6px] -rotate-45' : ''
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobileDrawer"
        aria-hidden={!isDrawerOpen}
        className={`${
          isDrawerOpen ? 'block' : 'hidden'
        } max-w-[1120px] mt-[10px] mx-auto bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-[20px] p-[16px] shadow-[var(--shadow-nav)]`}
      >
        <ul className="flex flex-col gap-[6px]">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={item.href}
                onClick={() => setIsDrawerOpen(false)}
                className="hover-smooth block py-[12px] px-[16px] rounded-[12px] font-medium text-[var(--text-primary)] hover:bg-[rgba(167,139,250,0.14)]"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
