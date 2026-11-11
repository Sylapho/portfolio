export type Theme = 'light' | 'dark';

/** Doit rester identique à la clé lue par le script inline de Base.astro. */
export const THEME_STORAGE_KEY = 'arthur-dubos-theme';

export const isTheme = (value: unknown): value is Theme => value === 'light' || value === 'dark';

export const oppositeTheme = (theme: Theme): Theme => (theme === 'dark' ? 'light' : 'dark');

const currentTheme = (): Theme => {
  const value = document.documentElement.dataset.theme;
  return isTheme(value) ? value : 'light';
};

function applyTheme(theme: Theme, button: HTMLButtonElement): void {
  document.documentElement.dataset.theme = theme;
  button.setAttribute('aria-pressed', String(theme === 'dark'));
}

/** Affiche le bouton de thème (masqué sans JavaScript) et synchronise son état. */
export function initThemeToggle(): void {
  const button = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
  if (!button) return;

  applyTheme(currentTheme(), button);
  button.hidden = false;

  button.addEventListener('click', () => {
    const next = oppositeTheme(currentTheme());
    applyTheme(next, button);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Le choix reste valable pour la page en cours.
    }
  });
}
