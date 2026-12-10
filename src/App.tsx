import { useCallback, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AmbientBackground } from './components/AmbientBackground';
import { BackToTop } from './components/BackToTop';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { ExpertiseSection } from './components/ExpertiseSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { HighlightsSection } from './components/HighlightsSection';
import { Navbar } from './components/Navbar';
import { PortfolioSection } from './components/PortfolioSection';
import { ProjectModal } from './components/ProjectModal';
import { useScrollSpy } from './hooks/useScrollSpy';
import { useTheme } from './hooks/useTheme';
import type { ProjectItem } from './types/portfolio';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const { activeSection, showBackToTop } = useScrollSpy('home');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const handleCloseModal = useCallback(() => {
    setSelectedProject(null);
  }, []);

  return (
    <>
      <AmbientBackground />
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        activeSection={activeSection}
      />

      <main>
        <HeroSection />
        <HighlightsSection />
        <AboutSection />
        <ExpertiseSection />
        <PortfolioSection onSelectProject={setSelectedProject} />
        <EducationSection />
        <ContactSection />
      </main>

      <Footer />

      <ProjectModal project={selectedProject} onClose={handleCloseModal} />
      <BackToTop visible={showBackToTop} />
    </>
  );
}

export default App;
