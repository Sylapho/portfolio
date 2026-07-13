import type { MouseEvent } from 'react';

import { siteConfig } from '../../config/site';
import { navigateToSection } from '../../utils/navigation';
import { BackgroundIllustration } from '../ui/BackgroundIllustration';
import { ButtonLink } from '../ui/ButtonLink';
import { CvDownload } from '../ui/CvDownload';
import { Icon } from '../ui/Icon';
import styles from './HeroSection.module.css';

export function HeroSection(): React.JSX.Element {
  const handleProjectsClick = (event: MouseEvent<HTMLAnchorElement>): void => {
    event.preventDefault();
    navigateToSection('projets');
  };

  return (
    <section aria-labelledby="hero-title" className={styles.hero} id="accueil" tabIndex={-1}>
      <div className={styles.inner}>
        <div className={styles.content}>
          <p className={styles.eyebrow}>
            {siteConfig.name} · {siteConfig.role}
          </p>
          <h1 className={styles.title} id="hero-title">
            Des applications web pensées{' '}
            <span className={styles.accent}>jusqu’à la production.</span>
          </h1>
          <p className={styles.introduction}>
            <strong>{siteConfig.headline}</strong> {siteConfig.introduction}
          </p>

          <div aria-label="Actions principales" className={styles.actions} role="group">
            <ButtonLink href="#projets" onClick={handleProjectsClick}>
              Voir mes projets <Icon name="arrow" />
            </ButtonLink>
            <CvDownload available={siteConfig.cvAvailable} path={siteConfig.cvPath} />
          </div>

          <div aria-label="Profils professionnels" className={styles.socials} role="group">
            <a
              className={styles.socialLink}
              href={siteConfig.githubUrl}
              rel="noreferrer"
              target="_blank"
            >
              <Icon name="github" /> GitHub <Icon name="external" size={14} />
            </a>
            {siteConfig.linkedinUrl ? (
              <a
                className={styles.socialLink}
                href={siteConfig.linkedinUrl}
                rel="noreferrer"
                target="_blank"
              >
                <Icon name="linkedin" /> LinkedIn <Icon name="external" size={14} />
              </a>
            ) : (
              <span className={styles.unavailable}>
                <Icon name="linkedin" /> LinkedIn à renseigner
              </span>
            )}
          </div>

          <div aria-label="Domaines d’intervention" className={styles.domains} role="group">
            <span className={styles.domain}>
              <strong>Interfaces</strong> React · TypeScript
            </span>
            <span className={styles.domain}>
              <strong>Systèmes</strong> API · Données
            </span>
            <span className={styles.domain}>
              <strong>Production</strong> Docker · CI/CD
            </span>
          </div>
        </div>
        <div className={styles.visual}>
          <BackgroundIllustration />
        </div>
      </div>
    </section>
  );
}
