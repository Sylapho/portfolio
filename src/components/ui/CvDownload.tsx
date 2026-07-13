import { ButtonLink } from './ButtonLink';
import { Icon } from './Icon';

export interface CvDownloadProps {
  readonly available: boolean;
  readonly path: string;
}

export function CvDownload({ available, path }: CvDownloadProps): React.JSX.Element {
  return (
    <ButtonLink
      download
      href={available ? path : undefined}
      unavailableLabel="Le CV sera disponible ici prochainement"
      variant="secondary"
    >
      <Icon name="download" /> Télécharger mon CV
    </ButtonLink>
  );
}
