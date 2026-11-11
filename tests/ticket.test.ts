import { describe, expect, it } from 'vitest';

import {
  TICKET_COLUMNS,
  centerText,
  illustrativeOrder,
  renderPreparationTicket,
  wrapText,
} from '../src/lib/ticket';

describe('ticket de préparation reconstitué', () => {
  const lines = renderPreparationTicket(illustrativeOrder);

  it('respecte la largeur de 42 colonnes de l’imprimante', () => {
    for (const line of lines) {
      const limit = line.emphasis === 'double' ? TICKET_COLUMNS / 2 : TICKET_COLUMNS;
      expect(line.text.length).toBeLessThanOrEqual(limit);
    }
  });

  it('encadre le ticket par des séparateurs et met les articles en capitales', () => {
    expect(lines[0]?.text).toBe('='.repeat(TICKET_COLUMNS));
    expect(lines.at(-1)?.text).toBe('='.repeat(TICKET_COLUMNS));
    expect(lines.some((line) => line.text === '1 X MENU ENFANT' && line.emphasis === 'bold')).toBe(
      true,
    );
    expect(lines.some((line) => line.text === 'DESSERT : CRÊPE CHOCOLAT')).toBe(true);
  });

  it('affiche le numéro de commande en double taille', () => {
    const number = lines.find((line) => line.emphasis === 'double');
    expect(number?.text.trim()).toBe(illustrativeOrder.orderNumber);
  });
});

describe('utilitaires de mise en page', () => {
  it('centre un texte sur la largeur donnée', () => {
    expect(centerText('AB', 6)).toBe('  AB');
    expect(centerText('ABCDEFGH', 4)).toBe('ABCD');
  });

  it('découpe les lignes trop longues sans dépasser la largeur', () => {
    expect(wrapText('un deux trois quatre', 9)).toEqual(['un deux', 'trois', 'quatre']);
    expect(wrapText('anticonstitutionnellement', 10)).toEqual(['anticonst…']);
    expect(wrapText('   ', 10)).toEqual(['']);
  });
});
