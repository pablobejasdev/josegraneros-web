import { MessageCircle } from 'lucide-react';
import { obtenerUrlWhatsApp } from '@/lib/configuracion';

/**
 * Acceso directo flotante a WhatsApp vecinal, visible sin tapar contenido.
 */
export function BotonWhatsAppFlotante() {
  const url = obtenerUrlWhatsApp(
    'Hola Jose Graneros, quiero acercar una consulta o propuesta de mi barrio en El Manantial.'
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir por WhatsApp al equipo de Jose Graneros"
      className="fixed right-4 bottom-4 z-30 flex items-center gap-2 rounded-full bg-base px-4 py-3 text-sm font-bold text-white shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-base-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acento sm:right-6 sm:bottom-6 sm:px-6"
    >
      <MessageCircle className="h-5 w-5 text-contraste" aria-hidden="true" />
      <span>WhatsApp vecinal</span>
    </a>
  );
}
