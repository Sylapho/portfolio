import { projects } from '../../data/projects';
import type { PortfolioProject, ProjectStatus } from '../../types/portfolio';
import { ButtonLink } from '../ui/ButtonLink';
import { Icon } from '../ui/Icon';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import { TagList } from '../ui/TagList';
import styles from './ProjectsSection.module.css';

function ProjectVisual(): React.JSX.Element {
  return (
    <div aria-hidden="true" className={styles.visual}>
      <div className={styles.browser}>
        <div className={styles.browserBar}>
          <span className={styles.browserDot} />
          <span className={styles.browserDot} />
          <span className={styles.browserDot} />
          <span className={styles.domain}>lescocottesdediane.fr</span>
        </div>
        <div className={styles.storefront}>
          <div className={styles.products}>
            {[0, 1, 2, 3].map((item) => (
              <div className={styles.product} key={item}>
                <span className={styles.productImage} />
                <span className={styles.productLine} />
                <span className={styles.productLineShort} />
              </div>
            ))}
          </div>
          <div className={styles.orderPanel}>
            <span className={styles.orderTitle}>Commande</span>
            <div className={styles.orderLines}>
              <span />
              <span />
              <span />
            </div>
            <span className={styles.orderButton} />
          </div>
        </div>
      </div>
    </div>
  );
}

const statusClassByStatus: Record<ProjectStatus, string> = {
  'production-active': styles.statusProduction ?? '',
  'in-development': styles.statusDevelopment ?? '',
  'coming-soon': styles.statusComingSoon ?? '',
};

export function ProjectCard({
  project,
}: {
  readonly project: PortfolioProject;
}): React.JSX.Element {
  const statusClasses = `${styles.status} ${statusClassByStatus[project.status]}`;

  if (project.comingSoon) {
    return (
      <article
        aria-labelledby={`${project.id}-title`}
        className={`${styles.project} ${styles.comingSoonProject}`}
      >
        <div className={styles.comingSoonContent}>
          <div className={styles.meta}>
            <span className={statusClasses}>{project.statusLabel}</span>
          </div>
          <h3 className={styles.title} id={`${project.id}-title`}>
            {project.title}
          </h3>
          <p className={styles.lead}>{project.shortDescription}</p>
          {project.technologies.length > 0 ? (
            <TagList
              items={project.technologies}
              label={`Technologies prévues pour ${project.title}`}
            />
          ) : null}
          <p className={styles.comingSoonNote}>{project.statusDescription}</p>
        </div>
      </article>
    );
  }

  return (
    <article aria-labelledby={`${project.id}-title`} className={styles.project}>
      <header className={styles.header}>
        <div>
          <div className={styles.meta}>
            {project.featured ? <span className={styles.featured}>Projet principal</span> : null}
            <span className={statusClasses}>{project.statusLabel}</span>
          </div>
          <h3 className={styles.title} id={`${project.id}-title`}>
            {project.title}
          </h3>
          <p className={styles.lead}>{project.description}</p>
        </div>
        {project.demoUrl || project.repositoryUrl ? (
          <div aria-label={`Liens pour ${project.title}`} className={styles.links} role="group">
            {project.demoUrl ? (
              <ButtonLink external href={project.demoUrl}>
                Voir le site <Icon name="external" size={17} />
              </ButtonLink>
            ) : null}
            {project.repositoryUrl ? (
              <ButtonLink external href={project.repositoryUrl} variant="secondary">
                <Icon name="github" size={18} /> Code source
              </ButtonLink>
            ) : null}
          </div>
        ) : null}
      </header>

      <div className={styles.overview}>
        <div className={styles.overviewItem}>
          <span className={styles.label}>Le besoin & les utilisateurs</span>
          <p>{project.problem}</p>
          <ul className={styles.userList}>
            {project.users.map((user) => (
              <li key={user}>{user}</li>
            ))}
          </ul>
        </div>
        <div className={styles.overviewItem}>
          <span className={styles.label}>Mon rôle</span>
          <p>{project.role}</p>
        </div>
      </div>

      <div className={styles.showcase}>
        {project.image ? (
          <div className={styles.visual}>
            <img
              alt={project.image.alt}
              height={project.image.height ?? 640}
              loading="lazy"
              src={project.image.src}
              width={project.image.width ?? 960}
            />
          </div>
        ) : (
          <ProjectVisual />
        )}
        <div className={styles.architecture}>
          <span className={styles.label}>Architecture applicative</span>
          <h4>Plusieurs interfaces, un même cœur métier.</h4>
          <ol className={styles.architectureList}>
            {project.architecture.map((item, index) => (
              <li className={styles.architectureItem} key={item}>
                <span className={styles.architectureIndex}>
                  {String(index + 1).padStart(2, '0')}
                </span>
                {item}
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className={styles.details}>
        <div className={styles.detailBlock}>
          <span className={styles.label}>Fonctionnalités</span>
          <h4>Du catalogue aux opérations.</h4>
          <ul className={styles.featureList}>
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </div>
        <div className={styles.detailBlock}>
          <span className={styles.label}>Résultats & apprentissages</span>
          <h4>Une base pensée pour le réel.</h4>
          <ul className={styles.resultList}>
            {project.results.map((result) => (
              <li key={result}>{result}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className={styles.techBlock}>
        <span className={styles.label}>Socle technique</span>
        <TagList items={project.technologies} label={`Technologies de ${project.title}`} />
      </div>

      <div className={styles.challenges}>
        <span className={styles.label}>Défis techniques</span>
        <h4 className={styles.challengesTitle}>
          Les sujets qui demandent plus qu’un assemblage d’outils.
        </h4>
        <div className={styles.challengeGrid}>
          {project.challenges.map((challenge) => (
            <article className={styles.challenge} key={challenge.title}>
              <h5>{challenge.title}</h5>
              <p>{challenge.description}</p>
            </article>
          ))}
        </div>
      </div>

      <p className={styles.statusNote}>
        <strong>État du projet :</strong> {project.statusDescription}
      </p>
    </article>
  );
}

export function ProjectsSection(): React.JSX.Element {
  return (
    <section aria-labelledby="projects-title" className={styles.section} id="projets" tabIndex={-1}>
      <div className={styles.inner}>
        <SectionHeading
          description="Un projet livré dans son ensemble : expérience client, outil métier, API, données et exploitation."
          eyebrow="02 · Projet sélectionné"
          id="projects-title"
          title="Une réalisation conçue comme un produit."
        />
        {projects.map((project) => (
          <Reveal key={project.id}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
