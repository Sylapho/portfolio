import type { MouseEvent } from 'react';

import type { SectionId } from '../../hooks/useActiveSection';
import { navigateToSection } from '../../utils/navigation';
import { Icon, type IconName } from '../ui/Icon';
import styles from './DockNavigation.module.css';

interface NavigationItem {
  readonly id: SectionId;
  readonly label: string;
  readonly icon: IconName;
}

const navigationItems: readonly NavigationItem[] = [
  { id: 'accueil', label: 'Accueil', icon: 'home' },
  { id: 'projets', label: 'Projets', icon: 'project' },
  { id: 'experiences', label: 'Expériences', icon: 'experience' },
  { id: 'competences', label: 'Compétences', icon: 'skill' },
  { id: 'contact', label: 'Contact', icon: 'contact' },
];

export interface DockNavigationProps {
  readonly activeSection: SectionId;
}

export function DockNavigation({ activeSection }: DockNavigationProps): React.JSX.Element {
  const handleNavigation = (event: MouseEvent<HTMLAnchorElement>, sectionId: SectionId): void => {
    event.preventDefault();
    navigateToSection(sectionId);
  };

  return (
    <nav aria-label="Navigation principale" className={styles.navigation}>
      <ul className={styles.list}>
        {navigationItems.map((item) => (
          <li key={item.id}>
            <a
              aria-current={activeSection === item.id ? 'location' : undefined}
              aria-label={item.label}
              className={styles.link}
              href={`#${item.id}`}
              onClick={(event) => handleNavigation(event, item.id)}
              title={item.label}
            >
              <Icon name={item.icon} />
              <span aria-hidden="true" className={styles.label}>
                {item.label}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
