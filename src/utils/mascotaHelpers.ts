import type { MascotaReportada } from '../types/mascota';
import type { Usuario } from '../types/user';

/**
 * Normaliza un número argentino al formato internacional sin símbolos (ej: 5492915551234)
 */
export const normalizarTelefonoAR = (telefono: string): string => {
  const limpio = telefono.replace(/[^0-9]/g, '');
  if (limpio.startsWith('54')) return limpio;
  if (limpio.startsWith('9')) return `54${limpio}`;
  return `549${limpio}`;
};

/**
 * Construye el enlace pre-rellenado de WhatsApp para contactar al publicador de una alerta
 */
export const generarEnlaceWhatsApp = (
  mascota: Pick<MascotaReportada, 'tipo' | 'estado' | 'barrio' | 'telefonoContacto' | 'nombreContacto'>
): string => {
  const numeroLimpio = mascota.telefonoContacto.replace(/[^0-9]/g, '');
  const articulo =
    mascota.tipo === 'perro' ? 'un perro' : mascota.tipo === 'gato' ? 'un gato' : 'una mascota';
  const estadoTexto = mascota.estado === 'perdido' ? 'perdido' : 'encontrado';

  const mensaje =
    mascota.estado === 'perdido'
      ? `Hola ${mascota.nombreContacto}, vi tu publicación en Alerta Mascota BB sobre ${articulo} ${estadoTexto} en el barrio ${mascota.barrio} y me quería poner en contacto contigo.`
      : `Hola ${mascota.nombreContacto}, vi tu publicación en Alerta Mascota BB sobre ${articulo} ${estadoTexto} en el barrio ${mascota.barrio} y quería consultarte si ya apareció el dueño o darte información.`;

  return `https://wa.me/${numeroLimpio}?text=${encodeURIComponent(mensaje)}`;
};

/**
 * Formatea una fecha ISO de forma relativa y amigable para tarjetas del feed
 */
export const formatearFechaRelativa = (isoString: string): string => {
  try {
    const fechaReporte = new Date(isoString);
    const diffMs = Date.now() - fechaReporte.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Hace un momento';
    if (diffMins < 60) return `Hace ${diffMins} min`;
    if (diffHours < 24) return `Hace ${diffHours} ${diffHours === 1 ? 'hora' : 'horas'}`;
    if (diffDays === 1) return 'Ayer';
    if (diffDays < 7) return `Hace ${diffDays} días`;

    return fechaReporte.toLocaleDateString('es-AR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  } catch {
    return 'Fecha no disponible';
  }
};

/**
 * Formatea una fecha ISO en formato extendido en español argentino para vistas de detalle
 */
export const formatearFechaDetallada = (isoString: string): string => {
  try {
    return new Date(isoString).toLocaleDateString('es-AR', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return 'Fecha no disponible';
  }
};

/**
 * Determina si una publicación pertenece al vecino autenticado actual
 */
export const esAutorDeMascota = (
  mascota: Pick<MascotaReportada, 'telefonoContacto' | 'nombreContacto'>,
  user: Usuario | null
): boolean => {
  if (!user) return false;
  return (
    mascota.telefonoContacto === user.telefono ||
    mascota.nombreContacto.toLowerCase() === user.nombre.toLowerCase()
  );
};

/**
 * Genera el enlace directo compartible (?alerta=ID) para una publicación
 */
export const obtenerUrlAlerta = (id: string): string => {
  return `${window.location.origin}${window.location.pathname}?alerta=${encodeURIComponent(id)}`;
};
