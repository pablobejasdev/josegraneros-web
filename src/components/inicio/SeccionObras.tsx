import { MapPin } from 'lucide-react';
import { EspacioFoto } from '@/components/ui/EspacioFoto';
import { OBRAS_Y_PROPUESTAS } from '@/data/contenidoSitio';

/**
 * Sección de obras proyectadas y acciones en territorio para El Manantial.
 */
export function SeccionObras() {
  return (
    <section
      id="obras"
      className="border-t border-neutro-borde bg-neutro-fondo py-16 lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-8 lg:px-16">
        <div className="max-w-3xl">
          <h2 className="titulo-h2 font-serif font-bold text-base">
            Obras y propuestas para El Manantial
          </h2>
          <p className="texto-cuerpo mt-4 text-neutro-secundario">
            Acciones concretas en territorio y prioridades de gestión relevadas calle por calle
            junto a familias, comerciantes e instituciones de nuestra comuna.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-12">
          {OBRAS_Y_PROPUESTAS.map((obra) => (
            <article
              key={obra.id}
              className="flex flex-col border-b border-neutro-borde pb-8"
            >
              <EspacioFoto
                rutaImagen={obra.rutaFoto}
                textoAlternativo={obra.titulo}
                tituloPendiente={obra.textoFotoPendiente}
                detallePendiente={obra.barrioReferencia}
                claseContenedor="aspect-[16/10]"
              />

              <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
                <span className="texto-auxiliar font-bold text-contraste">
                  {obra.categoria}
                </span>
                <span className="texto-auxiliar rounded-full bg-base px-3 py-1 font-semibold text-white">
                  {obra.estado}
                </span>
              </div>

              <h3 className="titulo-h3 mt-4 font-serif font-bold text-base">{obra.titulo}</h3>
              <p className="texto-cuerpo mt-4 text-neutro-secundario">{obra.resumen}</p>

              <div className="mt-4 flex items-center gap-2 text-neutro-secundario">
                <MapPin className="h-4 w-4 shrink-0 text-acento" aria-hidden="true" />
                <span className="texto-auxiliar font-semibold">{obra.barrioReferencia}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
