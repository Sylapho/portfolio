import { siteConfig } from '../../config/site';
import type { Theme } from '../../hooks/useTheme';
import { navigateToSection } from '../../utils/navigation';
import { ThemeToggle } from '../navigation/ThemeToggle';
import styles from './SiteHeader.module.css';

export interface SiteHeaderProps {
  readonly onToggleTheme: () => void;
  readonly theme: Theme;
}

export function SiteHeader({ onToggleTheme, theme }: SiteHeaderProps): React.JSX.Element {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a
          className={styles.brand}
          href="#accueil"
          onClick={(event) => {
            event.preventDefault();
            navigateToSection('accueil');
          }}
        >
          <span aria-hidden="true" className={styles.mark}>
            AD
          </span>
          <span>{siteConfig.name}</span>
          <span aria-hidden="true" className={styles.separator}>
            /
          </span>
          <span className={styles.role}>{siteConfig.role}</span>
        </a>
        <div className={styles.actions}>
          <span className={styles.availability}>Portfolio {new Date().getFullYear()}</span>
          <ThemeToggle onToggle={onToggleTheme} theme={theme} />
        </div>
      </div>
    </header>
  );
}
