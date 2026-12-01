import React from 'react';
import { Image, PlusCircle, X } from 'lucide-react';

interface PhotoUploadFieldProps {
  fotoBase64: string;
  fotoUrl: string;
  onChangeBase64: (val: string) => void;
  onChangeUrl: (val: string) => void;
  onError: (msg: string | null) => void;
}

const MAX_DIMENSION = 1080;
const MAX_RAW_SIZE_BYTES = 10 * 1024 * 1024; // 10MB antes de comprimir

/**
 * Comprime y redimensiona una imagen usando HTML5 Canvas para optimizar localStorage y Firestore
 */
const comprimirImagenBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('No se pudo leer la foto seleccionada.'));
    reader.onload = () => {
      const img = new window.Image();
      img.onerror = () => reject(new Error('El archivo seleccionado no es una imagen válida.'));
      img.onload = () => {
        const scale = Math.min(1, MAX_DIMENSION / Math.max(img.width, img.height));
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
};

export const PhotoUploadField: React.FC<PhotoUploadFieldProps> = ({
  fotoBase64,
  fotoUrl,
  onChangeBase64,
  onChangeUrl,
  onError,
}) => {
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    onError(null);
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > MAX_RAW_SIZE_BYTES) {
      onError('La foto supera los 10MB. Elige una imagen más liviana.');
      return;
    }

    try {
      const compressed = await comprimirImagenBase64(file);
      onChangeBase64(compressed);
      onChangeUrl('');
    } catch (err) {
      onError(err instanceof Error ? err.message : 'No se pudo procesar la foto seleccionada.');
    }
  };

  return (
    <div className="space-y-1.5">
      <label className="block text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wide flex items-center gap-1">
        <Image className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
        Foto de la Mascota
      </label>

      <div className="space-y-3">
        {fotoBase64 ? (
          <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-slate-950 border border-slate-100 dark:border-slate-800 flex items-center justify-center">
            <img
              src={fotoBase64}
              alt=""
              className="absolute inset-0 w-full h-full object-cover blur-md opacity-30 scale-105 pointer-events-none select-none"
            />
            <img
              src={fotoBase64}
              alt="Previsualización"
              className="relative z-10 max-w-full max-h-full object-contain pointer-events-none"
            />
            <button
              type="button"
              onClick={() => onChangeBase64('')}
              className="absolute top-2 right-2 p-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-full transition-all cursor-pointer shadow-md active:scale-95 z-20"
              title="Remover imagen"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <label
            htmlFor="foto-upload"
            className="flex flex-col items-center justify-center w-full aspect-video rounded-2xl border-2 border-dashed border-slate-200/50 dark:border-slate-800/55 bg-white/30 dark:bg-slate-950/20 hover:bg-white/60 dark:hover:bg-slate-950/40 cursor-pointer transition-all p-4 text-center group"
          >
            <div className="flex flex-col items-center justify-center space-y-1.5">
              <PlusCircle className="w-8 h-8 text-indigo-500 dark:text-indigo-400 transition-transform group-hover:scale-105" />
              <p className="text-xs font-bold text-slate-700 dark:text-slate-200">
                Subir imagen desde el dispositivo
              </p>
              <p className="text-[10px] text-slate-400 dark:text-slate-505 font-medium">
                Saca una foto o selecciónala (optimización automática)
              </p>
            </div>
            <input
              id="foto-upload"
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
            />
          </label>
        )}

        {!fotoBase64 && (
          <div className="space-y-1">
            <span className="text-[9px] text-slate-450 dark:text-slate-500 font-semibold uppercase tracking-wider block">
              O ingresa un enlace de internet
            </span>
            <input
              type="url"
              placeholder="https://ejemplo.com/foto.jpg"
              value={fotoUrl}
              onChange={(e) => {
                onChangeUrl(e.target.value);
                if (e.target.value) onChangeBase64('');
              }}
              className="w-full px-3.5 py-2.5 bg-white/40 dark:bg-slate-955/40 border border-slate-200/50 dark:border-slate-800/60 rounded-2xl text-xs focus:outline-none focus:border-indigo-500/80 dark:focus:border-indigo-400/80 focus:bg-white dark:focus:bg-slate-950/80 focus:ring-4 focus:ring-indigo-500/10 dark:focus:ring-indigo-400/5 transition-all text-slate-750 dark:text-slate-200"
            />
          </div>
        )}
      </div>
    </div>
  );
};
