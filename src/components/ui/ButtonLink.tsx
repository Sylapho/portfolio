import type { MouseEventHandler, ReactNode } from 'react';

import styles from './ButtonLink.module.css';

export interface ButtonLinkProps {
  readonly children: ReactNode;
  readonly className?: string | undefined;
  readonly download?: boolean;
  readonly external?: boolean;
  readonly href?: string | undefined;
  readonly onClick?: MouseEventHandler<HTMLAnchorElement> | undefined;
  readonly unavailableLabel?: string | undefined;
  readonly variant?: 'primary' | 'secondary' | 'ghost' | undefined;
}

export function ButtonLink({
  children,
  className,
  download = false,
  external = false,
  href,
  onClick,
  unavailableLabel = 'Indisponible pour le moment',
  variant = 'primary',
}: ButtonLinkProps): React.JSX.Element {
  const classes = [styles.button, styles[variant], className].filter(Boolean).join(' ');

  if (!href) {
    return (
      <span
        aria-disabled="true"
        className={`${classes} ${styles.disabled}`}
        title={unavailableLabel}
      >
        {children}
      </span>
    );
  }

  return (
    <a
      className={classes}
      download={download || undefined}
      href={href}
      onClick={onClick}
      rel={external ? 'noreferrer' : undefined}
      target={external ? '_blank' : undefined}
    >
      {children}
    </a>
  );
}
