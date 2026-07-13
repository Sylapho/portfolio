import { experiences } from '../../data/experiences';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import { TagList } from '../ui/TagList';
import styles from './ExperiencesSection.module.css';

export function ExperiencesSection(): React.JSX.Element {
  return (
    <section
      aria-labelledby="experiences-title"
      className={styles.section}
      id="experiences"
      tabIndex={-1}
    >
      <div className={styles.inner}>
        <SectionHeading
          description="Deux environnements métier, avec des utilisateurs, du matériel et des contraintes opérationnelles concrètes."
          eyebrow="03 · Expériences"
          id="experiences-title"
          title="Du code utilisé au quotidien."
        />
        <ol className={styles.timeline}>
          {experiences.map((experience) => (
            <li className={styles.timelineItem} key={experience.id}>
              <Reveal>
                <article className={styles.experience}>
                  <div className={styles.summary}>
                    <time
                      className={styles.period}
                      dateTime={'start' in experience.period ? experience.period.start : undefined}
                    >
                      {experience.period.label} · {experience.period.duration}
                    </time>
                    <h3 className={styles.title}>{experience.role}</h3>
                    <span className={styles.organization}>{experience.organization}</span>
                    <p className={styles.description}>{experience.summary}</p>
                    <div aria-label="Chiffres clés" className={styles.metrics} role="group">
                      {experience.metrics.map((metric) => (
                        <div className={styles.metric} key={`${metric.value}-${metric.label}`}>
                          <strong>{metric.value}</strong>
                          <span>{metric.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className={styles.details}>
                    <div>
                      <h4 className={styles.detailTitle}>Responsabilités</h4>
                      <ul className={styles.list}>
                        {experience.responsibilities.map((responsibility) => (
                          <li key={responsibility}>{responsibility}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className={styles.detailTitle}>Contexte & résultats</h4>
                      <ul className={styles.list}>
                        {experience.results.map((result) => (
                          <li key={result}>{result}</li>
                        ))}
                      </ul>
                    </div>
                    <div className={styles.technologies}>
                      <TagList
                        items={experience.technologies}
                        label={`Technologies utilisées chez ${experience.organization}`}
                      />
                    </div>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
