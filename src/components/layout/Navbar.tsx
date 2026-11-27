import React from 'react';
import { Plus, RefreshCw, Sun, Moon, LayoutGrid, List, LogIn } from 'lucide-react';
import { DESKTOP_NAV_ITEMS } from '../../constants/navigation';
import type { TabId } from '../../constants/navigation';
import type { Usuario } from '../../types/user';

interface NavbarProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  vista: 'grid' | 'list';
  onToggleVista: () => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
  loading: boolean;
  onReload: () => void;
  user: Usuario | null;
  isAuthenticated: boolean;
  onOpenProfile: () => void;
  onOpenAuth: () => void;
  onOpenReport: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onSelectTab,
  vista,
  onToggleVista,
  isDarkMode,
  onToggleTheme,
  loading,
  onReload,
  user,
  isAuthenticated,
  onOpenProfile,
  onOpenAuth,
  onOpenReport,
}) => {
  return (
    <header className="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl sticky top-0 z-40 px-6 py-4 flex items-center justify-between border-b border-white/20 dark:border-slate-800/40 shadow-sm flex-shrink-0 transition-all duration-300">
      <div className="flex items-center gap-3">
        <img
          src="/logo.svg"
          alt="Alerta Mascota BB Logo"
          className="w-9 h-9 object-contain cursor-pointer animate-fade-in"
          onClick={() => onSelectTab('feed')}
        />
        <div>
          <h1 className="font-extrabold text-slate-900 dark:text-white tracking-tight leading-none text-sm md:text-base">
            Alerta Mascota BB
          </h1>
          <p className="text-[9px] text-indigo-600 dark:text-indigo-400 font-bold tracking-wider uppercase mt-0.5">
            Bahía Blanca • Comunidad
          </p>
        </div>
      </div>

      {/* Navegación para Pantallas de Escritorio (md+) */}
      <nav className="hidden md:flex items-center gap-8">
        {DESKTOP_NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => onSelectTab(item.id)}
            className={`text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
              activeTab === item.id
                ? 'text-indigo-600 dark:text-indigo-400'
                : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300'
            }`}
          >
            {item.label}
          </button>
        ))}
      </nav>

      {/* Botones de acción del header */}
      <div className="flex items-center gap-2">
        {activeTab === 'feed' && (
          <button
            onClick={onToggleVista}
            className="p-2 text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300 active:scale-95 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-full transition-all cursor-pointer mr-1"
            title={vista === 'grid' ? 'Cambiar a vista de lista compacta' : 'Cambiar a vista de cuadrícula'}
          >
            {vista === 'grid' ? <List className="w-4.5 h-4.5" /> : <LayoutGrid className="w-4.5 h-4.5" />}
          </button>
        )}

        <button
          onClick={onToggleTheme}
          className="p-2 text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300 active:scale-95 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-full transition-all cursor-pointer mr-1"
          title={isDarkMode ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
        >
          {isDarkMode ? <Sun className="w-4.5 h-4.5 text-amber-400" /> : <Moon className="w-4.5 h-4.5" />}
        </button>

        {activeTab === 'feed' && (
          <button
            onClick={onReload}
            disabled={loading}
            className="p-2 text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300 active:scale-95 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-full transition-all cursor-pointer mr-1"
            title="Recargar alertas"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin text-indigo-500' : ''}`} />
          </button>
        )}

        {isAuthenticated && user ? (
          <button
            onClick={onOpenProfile}
            className="flex items-center gap-2 p-1.5 pr-3 bg-indigo-50 dark:bg-slate-800/80 hover:bg-indigo-100 dark:hover:bg-slate-800 border border-indigo-200/60 dark:border-slate-700 rounded-2xl transition-all cursor-pointer active:scale-95"
            title="Ver mi perfil"
          >
            <img
              src={user.avatarUrl || `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(user.nombre)}`}
              alt={user.nombre}
              className="w-7 h-7 rounded-xl object-cover border border-indigo-400/40"
            />
            <span className="text-xs font-extrabold text-slate-800 dark:text-slate-200 max-w-[90px] truncate hidden sm:inline">
              {user.nombre.split(' ')[0]}
            </span>
          </button>
        ) : (
          <button
            onClick={onOpenAuth}
            className="flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 px-3.5 py-2 rounded-2xl border border-indigo-200/80 dark:border-indigo-800/60 transition-all cursor-pointer active:scale-95"
          >
            <LogIn className="w-3.5 h-3.5" />
            <span>Ingresar</span>
          </button>
        )}

        <button
          onClick={onOpenReport}
          className="hidden md:flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 px-5 rounded-2xl text-xs transition-all shadow-sm active:scale-95 shadow-indigo-600/10 cursor-pointer ml-1"
        >
          <Plus className="w-4 h-4" />
          Crear Alerta
        </button>
      </div>
    </header>
  );
};
