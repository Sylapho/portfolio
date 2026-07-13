import { siteConfig } from '../../config/site';
import { ButtonLink } from '../ui/ButtonLink';
import { Icon } from '../ui/Icon';
import { Reveal } from '../ui/Reveal';
import styles from './ContactSection.module.css';

const contactSubject = encodeURIComponent('Échange depuis arthurdubos.fr');

export function ContactSection(): React.JSX.Element {
  const emailHref = siteConfig.email
    ? `mailto:${siteConfig.email}?subject=${contactSubject}`
    : undefined;

  return (
    <section aria-labelledby="contact-title" className={styles.section} id="contact" tabIndex={-1}>
      <div className={styles.inner}>
        <Reveal>
          <div className={styles.card}>
            <p className={styles.eyebrow}>06 · Contact</p>
            <h2 className={styles.title} id="contact-title">
              Parlons d’un produit à construire.
            </h2>
            <p className={styles.copy}>{siteConfig.contactPrompt}</p>
            <div aria-label="Moyens de contact" className={styles.actions} role="group">
              <ButtonLink
                href={emailHref}
                unavailableLabel="L’adresse e-mail sera ajoutée prochainement"
              >
                <Icon name="mail" /> M’écrire
              </ButtonLink>
              <ButtonLink external href={siteConfig.githubUrl} variant="secondary">
                <Icon name="github" /> GitHub
              </ButtonLink>
              <ButtonLink
                external
                href={siteConfig.linkedinUrl || undefined}
                unavailableLabel="Le profil LinkedIn reste à renseigner"
                variant="secondary"
              >
                <Icon name="linkedin" /> LinkedIn
              </ButtonLink>
            </div>
            {!siteConfig.email || !siteConfig.linkedinUrl ? (
              <p className={styles.note}>
                Les coordonnées indisponibles sont volontairement désactivées afin d’éviter tout
                lien factice.
              </p>
            ) : null}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
