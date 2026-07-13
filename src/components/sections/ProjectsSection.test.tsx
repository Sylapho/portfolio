import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { projects } from '../../data/projects';
import type { PortfolioProject } from '../../types/portfolio';
import { ProjectCard } from './ProjectsSection';

describe('ProjectCard', () => {
  it('affiche un futur projet sans CTA ni détail présenté comme achevé', () => {
    const comingSoonProject: PortfolioProject = {
      ...projects[0],
      id: 'future-project',
      title: 'Projet futur',
      shortDescription: 'Une expérimentation en cours de cadrage.',
      repositoryUrl: null,
      demoUrl: null,
      status: 'coming-soon',
      statusLabel: 'Bientôt disponible',
      statusDescription: 'Le périmètre sera documenté lorsque le projet sera suffisamment avancé.',
      featured: false,
      comingSoon: true,
    };

    render(<ProjectCard project={comingSoonProject} />);

    expect(screen.getByRole('heading', { name: 'Projet futur' })).toBeVisible();
    expect(screen.getByText('Bientôt disponible')).toBeVisible();
    expect(screen.getByText('Une expérimentation en cours de cadrage.')).toBeVisible();
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
    expect(screen.queryByText(comingSoonProject.problem)).not.toBeInTheDocument();
  });
});
