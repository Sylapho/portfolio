import { render } from '@testing-library/react';
import { axe } from 'jest-axe';
import { beforeEach, describe, expect, it } from 'vitest';

import { App } from './App';

describe('accessibilité automatisée', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.history.replaceState(null, '', '/');
    document.documentElement.dataset.theme = 'dark';
  });

  it('ne remonte aucune violation axe de base', async () => {
    const { container } = render(<App />);
    const results = await axe(container);

    expect(results.violations).toEqual([]);
  });
});
