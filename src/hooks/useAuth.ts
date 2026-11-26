import { useContext } from 'react';
import { AuthContext } from '../contexts/authContextDef';
import type { AuthContextType } from '../contexts/authContextDef';

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth debe ser utilizado dentro de un AuthProvider');
  }
  return context;
};
