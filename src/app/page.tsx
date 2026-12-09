import { BarraNavegacion } from '@/components/layout/BarraNavegacion';
import { PiePagina } from '@/components/layout/PiePagina';
import { BotonWhatsAppFlotante } from '@/components/ui/BotonWhatsAppFlotante';
import { SeccionPrincipal } from '@/components/inicio/SeccionPrincipal';
import { SeccionQuienSoy } from '@/components/inicio/SeccionQuienSoy';
import { SeccionObras } from '@/components/inicio/SeccionObras';
import { SeccionMedios } from '@/components/inicio/SeccionMedios';
import { SeccionEscucha } from '@/components/inicio/SeccionEscucha';

/**
 * Portada principal del sitio web (Propuesta 05: Cercanía y Medios).
 */
export default function PaginaInicio() {
  return (
    <>
      <BarraNavegacion rutaActiva="/" />
      <main>
        <SeccionPrincipal />
        <SeccionQuienSoy />
        <SeccionMedios />
        <SeccionObras />
        <SeccionEscucha />
      </main>
      <PiePagina />
      <BotonWhatsAppFlotante />
    </>
  );
}
