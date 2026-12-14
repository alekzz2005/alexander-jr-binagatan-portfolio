import { useCallback, useEffect, useState } from 'react';
import { SvgSprite } from './components/common/SvgSprite';
import { CreativeSection } from './components/creative/CreativeSection';
import { CertificationsSection } from './components/it/CertificationsSection';
import { ExperienceSection } from './components/it/ExperienceSection';
import { HeroSection } from './components/it/HeroSection';
import { ProjectsSection } from './components/it/ProjectsSection';
import { SkillsSection } from './components/it/SkillsSection';
import { BinderHoles } from './components/layout/BinderHoles';
import { Footer } from './components/layout/Footer';
import { ModeSwitcher } from './components/layout/ModeSwitcher';
import { TopBar } from './components/layout/TopBar';

const THEME_STORAGE_KEY = 'portfolio-theme';

function getInitialTheme() {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted environments
  }
  return 'light';
}

/**
 * Root portfolio sheet orchestrating IT Engineering, Creative views, and color theme.
 */
export function App() {
  const [viewMode, setViewMode] = useState('it');
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage access errors in restricted environments
    }
  }, [theme]);

  const handleSwitchView = useCallback((mode) => {
    setViewMode(mode);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const isItHidden = viewMode === 'creative';
  const isCreativeHidden = viewMode === 'it';

  return (
    <>
      <SvgSprite />
      <div className="portfolio-sheet" id="top">
        <BinderHoles />
        <TopBar />
        <ModeSwitcher
          viewMode={viewMode}
          onSwitchView={handleSwitchView}
          theme={theme}
          onToggleTheme={handleToggleTheme}
        />

        <div id="itPortfolioView" className={isItHidden ? 'view-hidden' : undefined}>
          <HeroSection onSwitchView={handleSwitchView} />
          <ExperienceSection />
          <ProjectsSection />
          <SkillsSection />
          <CertificationsSection />
        </div>

        <CreativeSection isHidden={isCreativeHidden} onSwitchView={handleSwitchView} />
        <Footer />
      </div>
    </>
  );
}

export default App;
