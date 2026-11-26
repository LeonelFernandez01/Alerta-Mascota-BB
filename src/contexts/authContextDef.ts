import { createContext } from 'react';
import type { Usuario, CredencialesLogin, DatosRegistro } from '../types/user';

export interface AuthContextType {
  user: Usuario | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (credenciales: CredencialesLogin) => Promise<{ success: boolean; message?: string }>;
  registro: (datos: DatosRegistro) => Promise<{ success: boolean; message?: string }>;
  logout: () => void;
  updateUser: (datos: Partial<Usuario>) => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);
