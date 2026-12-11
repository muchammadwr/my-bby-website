import { useCallback, useMemo, useState } from 'react';
import { AmbientBackground } from './components/layout/AmbientBackground';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { AboutSection } from './components/sections/AboutSection';
import { ContactSection } from './components/sections/ContactSection';
import { EducationSection } from './components/sections/EducationSection';
import { ExpertiseSection } from './components/sections/ExpertiseSection';
import { HeroSection } from './components/sections/HeroSection';
import { HighlightsSection } from './components/sections/HighlightsSection';
import { PortfolioSection } from './components/sections/PortfolioSection';
import { BackToTop } from './components/ui/BackToTop';
import { ProjectModal } from './components/ui/ProjectModal';
import { getPortfolioContent } from './data';
import { useLanguage } from './hooks/useLanguage';
import { useScrollSpy } from './hooks/useScrollSpy';
import { useTheme } from './hooks/useTheme';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage } = useLanguage();
  const { activeSection, showBackToTop } = useScrollSpy('home');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null
  );

  const content = useMemo(() => getPortfolioContent(language), [language]);

  const selectedProject = useMemo(
    () =>
      selectedProjectId
        ? (content.portfolio.projects.find((p) => p.id === selectedProjectId) ??
          null)
        : null,
    [content.portfolio.projects, selectedProjectId]
  );

  const handleCloseModal = useCallback(() => {
    setSelectedProjectId(null);
  }, []);

  return (
    <>
      <AmbientBackground />
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        language={language}
        onChangeLanguage={setLanguage}
        activeSection={activeSection}
        content={content}
      />

      <main>
        <HeroSection content={content} />
        <HighlightsSection content={content} />
        <AboutSection content={content} />
        <ExpertiseSection content={content} />
        <PortfolioSection
          content={content}
          onSelectProject={setSelectedProjectId}
        />
        <EducationSection content={content} />
        <ContactSection content={content} />
      </main>

      <Footer content={content} />

      <ProjectModal
        project={selectedProject}
        labels={content.modal}
        onClose={handleCloseModal}
      />
      <BackToTop visible={showBackToTop} label={content.backToTop.label} />
    </>
  );
}

export default App;
