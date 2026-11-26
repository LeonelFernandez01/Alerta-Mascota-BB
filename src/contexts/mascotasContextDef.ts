import { createContext } from 'react';
import type { MascotaReportada, BarrioBahia, EstadoMascota, TipoAnimal } from '../types/mascota';

export interface FiltrosMascotas {
  barrio: BarrioBahia | 'todos';
  estado: EstadoMascota | 'todos';
  tipo: TipoAnimal | 'todos';
  busqueda: string;
  soloFavoritos: boolean;
}

export interface MascotasContextType {
  mascotas: MascotaReportada[];
  rawMascotas: MascotaReportada[];
  loading: boolean;
  error: string | null;
  isSaving: boolean;
  isRealtime: boolean;
  filtros: FiltrosMascotas;
  setFiltro: <K extends keyof FiltrosMascotas>(key: K, value: FiltrosMascotas[K]) => void;
  resetearFiltros: () => void;
  agregarReporte: (nuevoReporte: Omit<MascotaReportada, 'id' | 'fecha'>) => Promise<MascotaReportada | null>;
  cambiarEstadoMascota: (id: string, nuevoEstado: EstadoMascota) => Promise<boolean>;
  eliminarMascota: (id: string) => Promise<boolean>;
  recargarMascotas: () => Promise<void>;
  vista: 'grid' | 'list';
  toggleVista: () => void;
  favoritosIds: string[];
  toggleFavorito: (id: string) => void;
  esFavorito: (id: string) => boolean;
}

export const MascotasContext = createContext<MascotasContextType | undefined>(undefined);
