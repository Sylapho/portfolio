import { siteConfig } from '../../config/site';
import { navigateToSection } from '../../utils/navigation';
import { Icon } from '../ui/Icon';
import styles from './SiteFooter.module.css';

export function SiteFooter(): React.JSX.Element {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p>
          © {new Date().getFullYear()} {siteConfig.name}.
        </p>
        <a
          className={styles.topLink}
          href="#accueil"
          onClick={(event) => {
            event.preventDefault();
            navigateToSection('accueil');
          }}
        >
          Retour en haut <Icon name="arrow" size={17} />
        </a>
      </div>
    </footer>
  );
}
