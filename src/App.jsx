import { useCallback, useState } from 'react';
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

/**
 * Root portfolio sheet orchestrating IT Engineering and Creative views.
 */
export function App() {
  const [viewMode, setViewMode] = useState('it');

  const handleSwitchView = useCallback((mode) => {
    setViewMode(mode);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const isItHidden = viewMode === 'creative';
  const isCreativeHidden = viewMode === 'it';

  return (
    <>
      <SvgSprite />
      <div className="portfolio-sheet" id="top">
        <BinderHoles />
        <TopBar />
        <ModeSwitcher viewMode={viewMode} onSwitchView={handleSwitchView} />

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
