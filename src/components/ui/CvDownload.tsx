import { useEffect, useRef, useState } from 'react';

import { ButtonLink } from './ButtonLink';
import buttonStyles from './ButtonLink.module.css';
import styles from './CvDownload.module.css';
import { Icon } from './Icon';

export interface CvDownloadProps {
  readonly available: boolean;
  readonly path: string;
}

export function CvDownload({ available, path }: CvDownloadProps): React.JSX.Element {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const previewButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isPreviewOpen) {
      return;
    }

    const dialog = dialogRef.current;

    if (!dialog) {
      return;
    }

    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
  }, [isPreviewOpen]);

  const closePreview = (): void => {
    const dialog = dialogRef.current;

    if (dialog && typeof dialog.close === 'function') {
      dialog.close();
    } else {
      setIsPreviewOpen(false);
      previewButtonRef.current?.focus();
    }
  };

  const handleDialogClose = (): void => {
    setIsPreviewOpen(false);
    previewButtonRef.current?.focus();
  };

  return (
    <>
      <button
        className={`${buttonStyles.button} ${buttonStyles.secondary}`}
        disabled={!available}
        onClick={() => setIsPreviewOpen(true)}
        ref={previewButtonRef}
        title={available ? undefined : 'Le CV sera disponible ici prochainement'}
        type="button"
      >
        <Icon name="preview" /> Aperçu du CV
      </button>
      <ButtonLink
        download
        href={available ? path : undefined}
        unavailableLabel="Le CV sera disponible ici prochainement"
        variant="ghost"
      >
        <Icon name="download" /> Télécharger mon CV
      </ButtonLink>

      {isPreviewOpen ? (
        <dialog
          aria-labelledby="cv-preview-title"
          className={styles.dialog}
          onCancel={(event) => {
            event.preventDefault();
            closePreview();
          }}
          onClose={handleDialogClose}
          ref={dialogRef}
        >
          <header className={styles.header}>
            <div>
              <span className={styles.eyebrow}>Curriculum vitæ</span>
              <h2 id="cv-preview-title">Aperçu du CV</h2>
            </div>
            <div className={styles.headerActions}>
              <a className={styles.openLink} href={path} rel="noreferrer" target="_blank">
                Nouvel onglet <Icon name="external" size={15} />
              </a>
              <button
                aria-label="Fermer l’aperçu du CV"
                className={styles.closeButton}
                onClick={closePreview}
                type="button"
              >
                <Icon name="close" />
              </button>
            </div>
          </header>
          <iframe
            className={styles.viewer}
            src={`${path}#view=FitH&toolbar=1&navpanes=0`}
            title="Document PDF du CV d’Arthur Dubos"
          />
        </dialog>
      ) : null}
    </>
  );
}
