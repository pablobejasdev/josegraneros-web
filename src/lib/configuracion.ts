/**
 * Lectura centralizada de variables de entorno públicas del sitio.
 */

const NUMERO_WHATSAPP_DEFECTO = '5493816991662';

export const CONFIGURACION_SITIO = {
  urlSitio: process.env.NEXT_PUBLIC_URL_SITIO ?? 'https://josegraneros.com.ar',
  urlValidacionSorteo:
    process.env.NEXT_PUBLIC_URL_VALIDACION_SORTEO ?? '/sorteo#validacion-organizador',
  urlDesarrollador:
    process.env.NEXT_PUBLIC_URL_DESARROLLADOR ?? 'https://pablobejas.vercel.app',
  whatsappNumero: process.env.NEXT_PUBLIC_WHATSAPP_NUMERO ?? NUMERO_WHATSAPP_DEFECTO,
  redes: {
    instagram:
      process.env.NEXT_PUBLIC_RED_INSTAGRAM ?? 'https://www.instagram.com/dr.josegraneros/',
    facebook:
      process.env.NEXT_PUBLIC_RED_FACEBOOK ??
      'https://www.facebook.com/profile.php?id=61593955073201',
    youtube: process.env.NEXT_PUBLIC_RED_YOUTUBE ?? 'https://youtube.com',
  },
} as const;

/**
 * Construye un enlace seguro a WhatsApp con un texto inicial codificado.
 */
export function obtenerUrlWhatsApp(textoInicial: string): string {
  const numeroLimpio = CONFIGURACION_SITIO.whatsappNumero.replace(/\D/g, '');
  const consulta = encodeURIComponent(textoInicial);
  return `https://wa.me/${numeroLimpio}?text=${consulta}`;
}
