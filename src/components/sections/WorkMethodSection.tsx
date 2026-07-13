import { workPrinciples } from '../../data/workPrinciples';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import styles from './WorkMethodSection.module.css';

export function WorkMethodSection(): React.JSX.Element {
  return (
    <section aria-labelledby="method-title" className={styles.section} id="methode">
      <div className={styles.inner}>
        <SectionHeading
          description="Une démarche pragmatique pour limiter les surprises entre la première idée et la mise en service."
          eyebrow="05 · Méthode"
          id="method-title"
          title="Réduire la complexité, sécuriser l’essentiel."
        />
        <Reveal>
          <ol className={styles.principles}>
            {workPrinciples.map((principle) => (
              <li className={styles.principle} key={principle.id}>
                <h3>{principle.title}</h3>
                <p>{principle.description}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
