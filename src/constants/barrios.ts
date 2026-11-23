import type { BarrioBahia } from '../types/mascota';

export const BARRIOS_BAHIA: readonly BarrioBahia[] = [
  'Centro',
  'Universitario',
  'Villa Mitre',
  'Patagonia',
  'Palihue',
  'Noroeste',
  'Harding Green',
  'Grumbein',
  'Punta Alta',
];

export const BARRIOS_CON_TODOS: readonly (BarrioBahia | 'todos')[] = [
  'todos',
  ...BARRIOS_BAHIA,
];
