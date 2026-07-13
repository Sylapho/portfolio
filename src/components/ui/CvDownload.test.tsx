import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { CvDownload } from './CvDownload';

describe('CvDownload', () => {
  it('désactive proprement le téléchargement quand le CV est absent', () => {
    render(<CvDownload available={false} path="/cv/arthur-dubos-cv.pdf" />);

    const unavailableControl = screen.getByText(/télécharger mon cv/i);
    expect(unavailableControl).toHaveAttribute('aria-disabled', 'true');
    expect(screen.queryByRole('link', { name: /télécharger mon cv/i })).not.toBeInTheDocument();
  });

  it('expose un vrai téléchargement quand le CV est disponible', () => {
    render(<CvDownload available path="/cv/arthur-dubos-cv.pdf" />);

    expect(screen.getByRole('link', { name: /télécharger mon cv/i })).toHaveAttribute(
      'href',
      '/cv/arthur-dubos-cv.pdf',
    );
    expect(screen.getByRole('link', { name: /télécharger mon cv/i })).toHaveAttribute('download');
  });
});
