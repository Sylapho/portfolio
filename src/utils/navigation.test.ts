import { afterEach, describe, expect, it, vi } from 'vitest';

import { navigateToSection } from './navigation';

describe('navigateToSection', () => {
  afterEach(() => {
    document.body.replaceChildren();
    vi.restoreAllMocks();
  });

  it('supprime le défilement animé quand le mouvement est réduit', () => {
    const target = document.createElement('section');
    target.id = 'cible';
    target.tabIndex = -1;
    document.body.append(target);

    vi.spyOn(window, 'matchMedia').mockReturnValue({
      matches: true,
      media: '(prefers-reduced-motion: reduce)',
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    });
    const scrollIntoView = vi.spyOn(target, 'scrollIntoView');

    navigateToSection('cible');

    expect(target).toHaveFocus();
    expect(scrollIntoView).toHaveBeenCalledWith({ behavior: 'auto', block: 'start' });
  });
});
