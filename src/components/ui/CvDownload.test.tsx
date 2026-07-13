import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { CvDownload } from './CvDownload';

describe('CvDownload', () => {
  it('désactive proprement le téléchargement quand le CV est absent', () => {
    render(<CvDownload available={false} path="/cv/arthur-dubos-cv.pdf" />);

    const unavailableControl = screen.getByText(/télécharger mon cv/i);
    expect(unavailableControl).toHaveAttribute('aria-disabled', 'true');
    expect(screen.queryByRole('link', { name: /télécharger mon cv/i })).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: /aperçu du cv/i })).toBeDisabled();
  });

  it('expose un vrai téléchargement quand le CV est disponible', () => {
    render(<CvDownload available path="/cv/arthur-dubos-cv.pdf" />);

    expect(screen.getByRole('link', { name: /télécharger mon cv/i })).toHaveAttribute(
      'href',
      '/cv/arthur-dubos-cv.pdf',
    );
    expect(screen.getByRole('link', { name: /télécharger mon cv/i })).toHaveAttribute('download');
  });

  it('affiche le PDF dans une fenêtre d’aperçu', async () => {
    const user = userEvent.setup();
    render(<CvDownload available path="/cv/arthur-dubos-cv-ats.pdf" />);

    await user.click(screen.getByRole('button', { name: /aperçu du cv/i }));

    expect(screen.getByRole('dialog', { name: /aperçu du cv/i })).toBeVisible();
    expect(screen.getByTitle(/document pdf du cv/i)).toHaveAttribute(
      'src',
      '/cv/arthur-dubos-cv-ats.pdf#view=FitH&toolbar=1&navpanes=0',
    );

    await user.click(screen.getByRole('button', { name: /fermer l’aperçu du cv/i }));

    expect(screen.queryByRole('dialog', { name: /aperçu du cv/i })).not.toBeInTheDocument();
  });
});
