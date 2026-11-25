import React, { useState } from 'react';
import { CheckCircle2, RotateCcw, Trash2 } from 'lucide-react';
import type { EstadoMascota } from '../types/mascota';

interface OwnerAlertActionsProps {
  id: string;
  estado: EstadoMascota;
  onToggleEstado: (id: string, nuevoEstado: EstadoMascota) => Promise<boolean>;
  onDelete: (id: string) => Promise<boolean>;
  onDeleted?: () => void;
  compact?: boolean;
}

export const OwnerAlertActions: React.FC<OwnerAlertActionsProps> = ({
  id,
  estado,
  onToggleEstado,
  onDelete,
  onDeleted,
  compact = false,
}) => {
  const [confirmDelete, setConfirmDelete] = useState(false);

  const handleDelete = async () => {
    const ok = await onDelete(id);
    setConfirmDelete(false);
    if (ok && onDeleted) onDeleted();
  };

  const btnPadding = compact ? 'py-2 px-3 text-[11px]' : 'py-2.5 px-3 text-xs';
  const iconSize = compact ? 'w-3.5 h-3.5' : 'w-4 h-4';

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={() => onToggleEstado(id, estado === 'perdido' ? 'encontrado' : 'perdido')}
        className={`flex-1 flex items-center justify-center gap-1.5 ${btnPadding} rounded-xl font-bold transition-all cursor-pointer active:scale-95 ${
          estado === 'perdido'
            ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm'
            : 'bg-amber-500/20 hover:bg-amber-500/30 text-amber-700 dark:text-amber-300 border border-amber-500/30'
        }`}
      >
        {estado === 'perdido' ? (
          <>
            <CheckCircle2 className={iconSize} />
            ¡Marcar como Encontrado!
          </>
        ) : (
          <>
            <RotateCcw className={iconSize} />
            Volver a Perdido
          </>
        )}
      </button>

      {confirmDelete ? (
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={handleDelete}
            className={`${compact ? 'px-2.5 py-2 text-[11px]' : 'px-3 py-2.5 text-xs'} rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold cursor-pointer active:scale-95`}
          >
            {compact ? 'Confirmar' : 'Borrar'}
          </button>
          <button
            type="button"
            onClick={() => setConfirmDelete(false)}
            className={`${compact ? 'px-2 py-2 text-[11px]' : 'px-2.5 py-2.5 text-xs'} rounded-xl bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold cursor-pointer`}
          >
            No
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setConfirmDelete(true)}
          className={`${compact ? 'p-2' : 'p-2.5'} rounded-xl bg-rose-50 dark:bg-rose-950/50 hover:bg-rose-100 dark:hover:bg-rose-900/70 text-rose-600 dark:text-rose-400 border border-rose-200/70 dark:border-rose-800/50 transition-colors cursor-pointer active:scale-95`}
          title="Eliminar publicación"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};
