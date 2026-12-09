import type { Metadata } from 'next';
import { BarraNavegacion } from '@/components/layout/BarraNavegacion';
import { PiePagina } from '@/components/layout/PiePagina';
import { BotonWhatsAppFlotante } from '@/components/ui/BotonWhatsAppFlotante';
import { PortadaSorteo } from '@/components/sorteo/PortadaSorteo';
import { GrillaPremios } from '@/components/sorteo/GrillaPremios';
import { InstruccionesSorteo } from '@/components/sorteo/InstruccionesSorteo';

export const metadata: Metadata = {
  title: 'Gran Sorteo Navideño · Jose Graneros · El Manantial',
  description:
    'Participación gratuita · 19 de Diciembre en Predio Tucu Meza, El Manantial. Moto Corven Energy 110cc 0Km, bicicletas, pileta Pelopincho y monopatines para niños.',
};

/**
 * Página promocional del Gran Sorteo Navideño (destino público del QR único).
 */
export default function PaginaSorteo() {
  return (
    <>
      <BarraNavegacion rutaActiva="/sorteo" />
      <main>
        <PortadaSorteo />
        <GrillaPremios />
        <InstruccionesSorteo />
      </main>
      <PiePagina />
      <BotonWhatsAppFlotante />
    </>
  );
}
