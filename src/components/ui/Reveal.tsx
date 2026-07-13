import type { ReactNode } from 'react';

import { useReveal } from '../../hooks/useReveal';
import styles from './Reveal.module.css';

export interface RevealProps {
  readonly children: ReactNode;
  readonly className?: string | undefined;
}

export function Reveal({ children, className }: RevealProps): React.JSX.Element {
  const { ref, isVisible } = useReveal<HTMLDivElement>();
  const classes = [styles.reveal, isVisible ? styles.visible : '', className]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} ref={ref}>
      {children}
    </div>
  );
}
