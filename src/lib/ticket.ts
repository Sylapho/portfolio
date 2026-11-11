/**
 * Reconstitution illustrative d'un ticket de préparation Samhain POS.
 * Reprend la mise en page du moteur de rendu du dépôt (src/printing/preparationTicketRenderer.ts) :
 * 42 colonnes, séparateurs « = », numéro en double taille, articles et options en capitales.
 * Comme dans le dépôt, le découpage en lignes supprime l'indentation des options.
 * La commande affichée est fictive.
 */
export const TICKET_COLUMNS = 42;

export interface TicketLine {
  readonly text: string;
  readonly emphasis?: 'bold' | 'double';
}

export interface TicketItem {
  readonly quantity: number;
  readonly name: string;
  readonly options: readonly { readonly group: string; readonly choice: string }[];
}

export interface TicketOrder {
  readonly orderNumber: string;
  readonly time: string;
  readonly terminal: string;
  readonly items: readonly TicketItem[];
}

const upper = (value: string): string => value.toLocaleUpperCase('fr-FR');

export function centerText(text: string, width: number = TICKET_COLUMNS): string {
  const clipped = text.length > width ? text.slice(0, width) : text;
  const left = Math.floor((width - clipped.length) / 2);
  return `${' '.repeat(left)}${clipped}`;
}

export function wrapText(text: string, width: number = TICKET_COLUMNS): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= width) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word.length > width ? `${word.slice(0, width - 1)}…` : word;
    }
  }
  if (current) lines.push(current);
  return lines.length > 0 ? lines : [''];
}

export function renderPreparationTicket(order: TicketOrder): TicketLine[] {
  const rule = '='.repeat(TICKET_COLUMNS);
  const lines: TicketLine[] = [
    { text: rule },
    { text: centerText('COMMANDE'), emphasis: 'bold' },
    // Le double taille occupe deux colonnes par caractère : on centre sur la moitié de la largeur.
    { text: centerText(order.orderNumber, TICKET_COLUMNS / 2), emphasis: 'double' },
    { text: rule },
    { text: centerText(order.time) },
    { text: centerText(order.terminal) },
    { text: '' },
  ];

  for (const item of order.items) {
    for (const text of wrapText(upper(`${item.quantity} x ${item.name}`))) {
      lines.push({ text, emphasis: 'bold' });
    }
    for (const option of item.options) {
      for (const text of wrapText(`  ${upper(option.group)} : ${upper(option.choice)}`)) {
        lines.push({ text });
      }
    }
    lines.push({ text: '' });
  }

  lines.push({ text: rule });
  return lines;
}

/** Commande fictive construite avec des produits du catalogue initial du dépôt. */
export const illustrativeOrder: TicketOrder = {
  orderNumber: 'A-0042',
  time: '19:42',
  terminal: 'Caisse A',
  items: [
    {
      quantity: 1,
      name: 'Menu enfant',
      options: [
        { group: 'Plat', choice: 'Saucisse avec frites' },
        { group: 'Boisson', choice: 'Eau' },
        { group: 'Dessert', choice: 'Crêpe chocolat' },
      ],
    },
    { quantity: 2, name: 'Omelette', options: [] },
  ],
};
