export type TabId = 'feed' | 'mapa' | 'estadisticas' | 'recursos' | 'info';

export interface NavItem {
  id: TabId;
  label: string;
}

export const DESKTOP_NAV_ITEMS: readonly NavItem[] = [
  { id: 'feed', label: 'Feed de Alertas' },
  { id: 'mapa', label: 'Mapa Interactivo' },
  { id: 'estadisticas', label: 'Estadísticas' },
  { id: 'recursos', label: 'Zoonosis y Refugios' },
  { id: 'info', label: 'Cómo Funciona' },
];
