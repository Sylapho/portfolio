import { DockNavigation } from '../components/navigation/DockNavigation';
import { SiteFooter } from '../components/layout/SiteFooter';
import { SiteHeader } from '../components/layout/SiteHeader';
import { AboutSection } from '../components/sections/AboutSection';
import { ContactSection } from '../components/sections/ContactSection';
import { ExperiencesSection } from '../components/sections/ExperiencesSection';
import { HeroSection } from '../components/sections/HeroSection';
import { ProjectsSection } from '../components/sections/ProjectsSection';
import { SkillsSection } from '../components/sections/SkillsSection';
import { WorkMethodSection } from '../components/sections/WorkMethodSection';
import { useActiveSection } from '../hooks/useActiveSection';
import { useTheme } from '../hooks/useTheme';
import styles from './App.module.css';

export function App(): React.JSX.Element {
  const { theme, toggleTheme } = useTheme();
  const activeSection = useActiveSection();

  return (
    <div className={styles.page}>
      <a className={styles.skipLink} href="#contenu">
        Aller au contenu principal
      </a>
      <SiteHeader onToggleTheme={toggleTheme} theme={theme} />
      <main className={styles.main} id="contenu" tabIndex={-1}>
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <ExperiencesSection />
        <SkillsSection />
        <WorkMethodSection />
        <ContactSection />
      </main>
      <SiteFooter />
      <DockNavigation activeSection={activeSection} />
    </div>
  );
}
