import styles from './SectionHeading.module.css';

export interface SectionHeadingProps {
  readonly description?: string;
  readonly eyebrow: string;
  readonly id: string;
  readonly title: string;
}

export function SectionHeading({
  description,
  eyebrow,
  id,
  title,
}: SectionHeadingProps): React.JSX.Element {
  return (
    <header className={styles.heading}>
      <span className={styles.eyebrow}>{eyebrow}</span>
      <h2 className={styles.title} id={id}>
        {title}
      </h2>
      {description ? <p className={styles.description}>{description}</p> : null}
    </header>
  );
}
