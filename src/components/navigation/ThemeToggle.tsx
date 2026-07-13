import type { Theme } from '../../hooks/useTheme';
import { Icon } from '../ui/Icon';
import styles from './ThemeToggle.module.css';

export interface ThemeToggleProps {
  readonly onToggle: () => void;
  readonly theme: Theme;
}

export function ThemeToggle({ onToggle, theme }: ThemeToggleProps): React.JSX.Element {
  const nextThemeLabel = theme === 'dark' ? 'clair' : 'sombre';

  return (
    <button
      aria-label={`Activer le thème ${nextThemeLabel}`}
      className={styles.toggle}
      onClick={onToggle}
      title={`Activer le thème ${nextThemeLabel}`}
      type="button"
    >
      <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
    </button>
  );
}
