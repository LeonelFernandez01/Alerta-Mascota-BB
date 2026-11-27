import React from 'react';
import { Home, MapPin, Plus, BarChart3, HeartHandshake, User } from 'lucide-react';
import type { TabId } from '../../constants/navigation';
import type { Usuario } from '../../types/user';

interface MobileNavProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  user: Usuario | null;
  isAuthenticated: boolean;
  onOpenReport: () => void;
  onOpenProfile: () => void;
  onOpenAuth: () => void;
}

const navBtnClass = (isActive: boolean) =>
  `flex flex-col items-center gap-1 transition-colors cursor-pointer ${
    isActive
      ? 'text-indigo-600 dark:text-indigo-400'
      : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300'
  }`;

export const MobileNav: React.FC<MobileNavProps> = ({
  activeTab,
  onSelectTab,
  user,
  isAuthenticated,
  onOpenReport,
  onOpenProfile,
  onOpenAuth,
}) => {
  return (
    <nav className="fixed bottom-0 inset-x-0 bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl border-t border-white/20 dark:border-slate-800/40 py-3.5 px-4 flex items-center justify-around z-35 shadow-[0_-8px_30px_rgba(0,0,0,0.02)] md:hidden transition-all duration-300">
      <button onClick={() => onSelectTab('feed')} className={navBtnClass(activeTab === 'feed')}>
        <Home className="w-5 h-5" />
        <span className="text-[10px] font-semibold">Alertas</span>
      </button>

      <button onClick={() => onSelectTab('mapa')} className={navBtnClass(activeTab === 'mapa')}>
        <MapPin className="w-5 h-5" />
        <span className="text-[10px] font-semibold">Mapa</span>
      </button>

      <button
        onClick={onOpenReport}
        className="w-12 h-12 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full flex items-center justify-center shadow-md shadow-indigo-600/30 active:scale-95 transition-all transform -translate-y-4 border-4 border-white dark:border-slate-950 cursor-pointer"
        title="Crear Alerta"
      >
        <Plus className="w-6 h-6" />
      </button>

      <button onClick={() => onSelectTab('estadisticas')} className={navBtnClass(activeTab === 'estadisticas')}>
        <BarChart3 className="w-5 h-5" />
        <span className="text-[10px] font-semibold">Stats</span>
      </button>

      <button onClick={() => onSelectTab('recursos')} className={navBtnClass(activeTab === 'recursos')}>
        <HeartHandshake className="w-5 h-5" />
        <span className="text-[10px] font-semibold">Zoonosis</span>
      </button>

      {isAuthenticated && user ? (
        <button onClick={onOpenProfile} className="flex flex-col items-center gap-1 text-indigo-600 dark:text-indigo-400 cursor-pointer">
          <img
            src={user.avatarUrl || `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(user.nombre)}`}
            alt={user.nombre}
            className="w-5 h-5 rounded-full object-cover border border-indigo-500"
          />
          <span className="text-[10px] font-semibold">Perfil</span>
        </button>
      ) : (
        <button onClick={onOpenAuth} className={navBtnClass(false)}>
          <User className="w-5 h-5" />
          <span className="text-[10px] font-semibold">Ingresar</span>
        </button>
      )}
    </nav>
  );
};
