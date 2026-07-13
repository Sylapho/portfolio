import { siteConfig } from '../../config/site';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import styles from './AboutSection.module.css';

export function AboutSection(): React.JSX.Element {
  return (
    <section aria-labelledby="about-title" className={styles.section} id="a-propos">
      <div className={styles.inner}>
        <SectionHeading
          description="Un profil orienté produit, avec une vision qui ne s’arrête pas à l’interface."
          eyebrow="01 · À propos"
          id="about-title"
          title="Construire l’ensemble, comprendre chaque couche."
        />
        <Reveal className={styles.layout}>
          <div className={styles.copy}>
            {siteConfig.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div aria-label="Repères du parcours" className={styles.facts} role="group">
            <div className={styles.fact}>
              <span className={styles.factLabel}>Formation</span>
              <strong>{siteConfig.education.degree}</strong>
              <p>
                {siteConfig.education.institution} · {siteConfig.education.graduationYear}
              </p>
            </div>
            <div className={styles.fact}>
              <span className={styles.factLabel}>Cap</span>
              <strong>Du besoin à l’exploitation</strong>
              <p>Frontend, backend, données, sécurité et déploiement.</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
