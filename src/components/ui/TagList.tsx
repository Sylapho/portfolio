import styles from './TagList.module.css';

export interface TagListProps {
  readonly items: readonly string[];
  readonly label: string;
}

export function TagList({ items, label }: TagListProps): React.JSX.Element {
  return (
    <ul aria-label={label} className={styles.list}>
      {items.map((item) => (
        <li className={styles.tag} key={item}>
          {item}
        </li>
      ))}
    </ul>
  );
}
