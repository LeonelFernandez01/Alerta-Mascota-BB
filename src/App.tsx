import { useState, lazy, Suspense } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { FeedPage } from './pages/FeedPage';
import { MascotasProvider } from './contexts/MascotasContext';

const MapaPage = lazy(() => import('./pages/MapaPage').then((m) => ({ default: m.MapaPage })));
const EstadisticasPage = lazy(() =>
  import('./pages/EstadisticasPage').then((m) => ({ default: m.EstadisticasPage }))
);
const RecursosPage = lazy(() =>
  import('./pages/RecursosPage').then((m) => ({ default: m.RecursosPage }))
);
const InfoPage = lazy(() => import('./pages/InfoPage').then((m) => ({ default: m.InfoPage })));

const PageFallback = () => (
  <div className="flex flex-col items-center justify-center py-24 gap-3 text-slate-400 dark:text-slate-500">
    <Loader2 className="w-7 h-7 animate-spin text-indigo-500" />
    <span className="text-xs font-semibold">Cargando sección...</span>
  </div>
);
import { AuthProvider } from './contexts/AuthContext';
import { useMascotas } from './hooks/useMascotas';
import { useDarkMode } from './hooks/useDarkMode';
import { useAuth } from './hooks/useAuth';
import { ReportModal } from './components/ReportModal';
import { AuthModal } from './components/AuthModal';
import { UserProfileModal } from './components/UserProfileModal';
import { Navbar } from './components/layout/Navbar';
import { MobileNav } from './components/layout/MobileNav';
import type { TabId } from './constants/navigation';
import type { MascotaReportada } from './types/mascota';

function MainLayout() {
  const { agregarReporte, recargarMascotas, loading, vista, toggleVista } = useMascotas();
  const { isDarkMode, toggleTheme } = useDarkMode();
  const { user, isAuthenticated } = useAuth();

  const [activeTab, setActiveTab] = useState<TabId>('feed');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [successToast, setSuccessToast] = useState<string | null>(null);

  const handleSaveReport = async (
    nuevoReporte: Omit<MascotaReportada, 'id' | 'fecha'>
  ): Promise<boolean> => {
    const result = await agregarReporte(nuevoReporte);
    if (result) {
      setSuccessToast('¡Alerta publicada! Ya aparece en la lista.');
      setTimeout(() => setSuccessToast(null), 4000);
      setActiveTab('feed');
      return true;
    }
    return false;
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col antialiased transition-colors duration-300 relative overflow-x-hidden">
      {/* Ambient Glows de Fondo */}
      <div className="absolute w-[350px] h-[350px] rounded-full bg-indigo-500/5 dark:bg-indigo-500/10 blur-[130px] top-[10%] -left-[100px] pointer-events-none z-0 animate-float-slow" />
      <div className="absolute w-[300px] h-[300px] rounded-full bg-purple-500/5 dark:bg-purple-500/8 blur-[120px] top-[40%] -right-[80px] pointer-events-none z-0 animate-float-slow-alt" />
      <div className="absolute w-[280px] h-[280px] rounded-full bg-indigo-500/5 dark:bg-indigo-500/8 blur-[110px] bottom-[15%] left-[5%] pointer-events-none z-0 animate-float-slow" />

      <Navbar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        vista={vista}
        onToggleVista={toggleVista}
        isDarkMode={isDarkMode}
        onToggleTheme={toggleTheme}
        loading={loading}
        onReload={recargarMascotas}
        user={user}
        isAuthenticated={isAuthenticated}
        onOpenProfile={() => setIsProfileModalOpen(true)}
        onOpenAuth={() => setIsAuthModalOpen(true)}
        onOpenReport={() => setIsModalOpen(true)}
      />

      {/* Contenido de la Página con carga diferida para vistas secundarias */}
      <div className="flex-grow w-full">
        {activeTab === 'feed' ? (
          <FeedPage />
        ) : (
          <Suspense fallback={<PageFallback />}>
            {activeTab === 'mapa' && <MapaPage />}
            {activeTab === 'estadisticas' && <EstadisticasPage />}
            {activeTab === 'recursos' && <RecursosPage />}
            {activeTab === 'info' && <InfoPage />}
          </Suspense>
        )}
      </div>

      {/* Toast de Éxito */}
      {successToast && (
        <div className="fixed bottom-20 inset-x-4 md:bottom-6 md:right-6 md:left-auto md:max-w-md z-50 p-4 rounded-2xl bg-emerald-600 text-white shadow-xl flex items-center gap-3 animate-slide-up border border-emerald-500 mx-2">
          <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
          <span className="text-xs font-semibold">{successToast}</span>
        </div>
      )}

      <MobileNav
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        user={user}
        isAuthenticated={isAuthenticated}
        onOpenReport={() => setIsModalOpen(true)}
        onOpenProfile={() => setIsProfileModalOpen(true)}
        onOpenAuth={() => setIsAuthModalOpen(true)}
      />

      <ReportModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveReport}
      />
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
      />
      <UserProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
      />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <MascotasProvider>
        <MainLayout />
      </MascotasProvider>
    </AuthProvider>
  );
}

export default App;
