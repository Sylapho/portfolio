import { statSync } from 'node:fs';
import { join } from 'node:path';

import { site } from '../data/site';

export const formatFileSize = (bytes: number): string =>
  bytes < 1024 * 1024
    ? `${Math.max(1, Math.round(bytes / 1024))} Ko`
    : `${(bytes / (1024 * 1024)).toFixed(1).replace('.', ',')} Mo`;

/** Libellé « PDF, 5 Ko » calculé au build ; échoue si le CV référencé n'existe pas. */
export function cvLabel(publicDir: string = join(process.cwd(), 'public')): string {
  const { size } = statSync(join(publicDir, site.cvPath));
  return `PDF, ${formatFileSize(size)}`;
}
