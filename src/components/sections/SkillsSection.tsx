import { learningSkills, skillGroups } from '../../data/skills';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import { SkillLogo } from '../ui/SkillLogo';
import styles from './SkillsSection.module.css';

export function SkillsSection(): React.JSX.Element {
  return (
    <section
      aria-labelledby="skills-title"
      className={styles.section}
      id="competences"
      tabIndex={-1}
    >
      <div className={styles.inner}>
        <SectionHeading
          description="Des outils regroupés par usage, sans note arbitraire : l’important reste ce qu’ils permettent de construire."
          eyebrow="04 · Compétences"
          id="skills-title"
          title="Un socle fullstack, organisé par responsabilités."
        />
        <Reveal>
          <div className={styles.grid}>
            {skillGroups.map((group, index) => (
              <article className={styles.group} key={group.id}>
                <span className={styles.groupIndex}>
                  {String(index + 1).padStart(2, '0')} /{' '}
                  {String(skillGroups.length).padStart(2, '0')}
                </span>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
                <ul className={styles.skillList}>
                  {group.skills.map((skill) => (
                    <li className={styles.skill} key={skill}>
                      <SkillLogo name={skill} />
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div aria-labelledby="learning-title" className={styles.learning} role="group">
            <div className={styles.learningHeader}>
              <span>En cours d’apprentissage</span>
              <h3 id="learning-title">Élargir le terrain de jeu.</h3>
            </div>
            <ul className={styles.learningList}>
              {learningSkills.map((skill) => (
                <li className={styles.learningItem} key={skill.name}>
                  <strong>
                    <SkillLogo name={skill.name} />
                    {skill.name}
                  </strong>
                  <span>{skill.focus}</span>
                </li>
              ))}
            </ul>
          </div>
          <p className={styles.legend}>
            La présentation distingue le socle utilisé dans mes projets des technologies que
            j’approfondis actuellement.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
