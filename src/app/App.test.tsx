import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';

import { siteConfig } from '../config/site';
import { App } from './App';

describe('portfolio', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.history.replaceState(null, '', '/');
    document.documentElement.dataset.theme = 'dark';
  });

  it('affiche clairement l’identité principale', () => {
    render(<App />);

    expect(screen.getByText('Arthur Dubos · Développeur fullstack')).toBeVisible();
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /des applications web pensées jusqu’à la production/i,
      }),
    ).toBeVisible();
  });

  it('présente Les Cocottes de Diane comme projet principal', () => {
    render(<App />);

    expect(screen.getByRole('heading', { level: 3, name: 'Les Cocottes de Diane' })).toBeVisible();
    expect(screen.getByText('Projet principal')).toBeVisible();
    expect(screen.getByRole('link', { name: /voir le site/i })).toHaveAttribute(
      'href',
      'https://lescocottesdediane.fr',
    );
  });

  it('utilise les liens professionnels et le CV centralisés', () => {
    render(<App />);

    const githubLinks = screen.getAllByRole('link', { name: /github/i });
    expect(githubLinks.length).toBeGreaterThan(0);
    githubLinks.forEach((link) => expect(link).toHaveAttribute('href', siteConfig.githubUrl));

    const linkedinLinks = screen.getAllByRole('link', { name: /linkedin/i });
    linkedinLinks.forEach((link) => expect(link).toHaveAttribute('href', siteConfig.linkedinUrl));

    expect(screen.getByRole('link', { name: /télécharger mon cv/i })).toHaveAttribute(
      'href',
      siteConfig.cvPath,
    );
  });

  it('navigue vers une section, met à jour l’URL et déplace le focus', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('link', { name: 'Projets' }));

    expect(window.location.hash).toBe('#projets');
    expect(document.getElementById('projets')).toHaveFocus();
  });

  it('place le lien d’évitement en premier dans l’ordre clavier', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.tab();

    expect(screen.getByRole('link', { name: /aller au contenu principal/i })).toHaveFocus();
  });
});
