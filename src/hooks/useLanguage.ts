import { useCallback, useEffect, useState } from 'react';
import { SITE_CONFIG } from '../data/siteConfig';
import type { Language } from '../types/portfolio';

const STORAGE_KEY = 'nh-portfolio-lang';

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en';
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved === 'en' || saved === 'id') {
    return saved;
  }
  return 'en';
}

export function useLanguage() {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    document.documentElement.setAttribute(
      'lang',
      language === 'id' ? 'id' : 'en-GB'
    );
    document.title = SITE_CONFIG.documentTitle[language];
  }, [language]);

  const setLanguage = useCallback((nextLang: Language) => {
    setLanguageState(nextLang);
    window.localStorage.setItem(STORAGE_KEY, nextLang);
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguageState((prev) => {
      const next: Language = prev === 'en' ? 'id' : 'en';
      window.localStorage.setItem(STORAGE_KEY, next);
      return next;
    });
  }, []);

  return { language, setLanguage, toggleLanguage };
}
