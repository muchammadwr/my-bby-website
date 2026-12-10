import { useEffect, useState } from 'react';

export function useScrollSpy(defaultSection = 'home') {
  const [activeSection, setActiveSection] = useState<string>(defaultSection);
  const [showBackToTop, setShowBackToTop] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll<HTMLElement>('main section[id]');
      const scrollPos = window.scrollY + 160;

      sections.forEach((section) => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');

        if (id && scrollPos >= top && scrollPos < top + height) {
          setActiveSection(id);
        }
      });

      setShowBackToTop(window.scrollY > 420);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return { activeSection, showBackToTop };
}
