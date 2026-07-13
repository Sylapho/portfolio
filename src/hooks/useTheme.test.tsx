import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { ThemeToggle } from '../components/navigation/ThemeToggle';
import { THEME_STORAGE_KEY, useTheme } from './useTheme';

function ThemeHarness(): React.JSX.Element {
  const { theme, toggleTheme } = useTheme();
  return (
    <>
      <output aria-label="Thème actif">{theme}</output>
      <ThemeToggle onToggle={toggleTheme} theme={theme} />
    </>
  );
}

describe('useTheme', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.dataset.theme = 'dark';
  });

  it('change le thème et conserve le choix', async () => {
    const user = userEvent.setup();
    render(<ThemeHarness />);

    await user.click(screen.getByRole('button', { name: /activer le thème clair/i }));

    expect(screen.getByLabelText('Thème actif')).toHaveTextContent('light');
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('light');
  });

  it('reprend le thème déjà appliqué par le script anti-flash', () => {
    window.localStorage.setItem(THEME_STORAGE_KEY, 'light');
    document.documentElement.dataset.theme = 'light';

    render(<ThemeHarness />);

    expect(screen.getByLabelText('Thème actif')).toHaveTextContent('light');
    expect(screen.getByRole('button', { name: /activer le thème sombre/i })).toBeVisible();
  });

  it('ne remplace pas un choix explicite lors d’un changement du système', async () => {
    const user = userEvent.setup();
    let systemThemeListener: ((event: MediaQueryListEvent) => void) | undefined;

    vi.spyOn(window, 'matchMedia').mockReturnValue({
      matches: false,
      media: '(prefers-color-scheme: light)',
      onchange: null,
      addEventListener: (_type: string, listener: EventListenerOrEventListenerObject) => {
        systemThemeListener = listener as (event: MediaQueryListEvent) => void;
      },
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    });
    render(<ThemeHarness />);

    await user.click(screen.getByRole('button', { name: /activer le thème clair/i }));
    act(() => systemThemeListener?.({ matches: false } as MediaQueryListEvent));

    expect(screen.getByLabelText('Thème actif')).toHaveTextContent('light');
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('light');
  });
});
