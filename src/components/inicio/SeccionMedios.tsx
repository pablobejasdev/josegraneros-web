import { ExternalLink, Play } from 'lucide-react';
import { VIDEOS_Y_MEDIOS } from '@/data/contenidoSitio';

/**
 * Sección central de la Propuesta 05: entrevistas, videos y apariciones en medios.
 */
export function SeccionMedios() {
  const videoPrincipal = VIDEOS_Y_MEDIOS.find((video) => video.esPrincipal) ?? VIDEOS_Y_MEDIOS[0];
  const otrosVideos = VIDEOS_Y_MEDIOS.filter((video) => video.id !== videoPrincipal?.id);

  if (!videoPrincipal) {
    return null;
  }

  return (
    <section
      id="medios"
      className="border-t border-neutro-borde bg-neutro-superficie/60 py-16 lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-8 lg:px-16">
        <div className="max-w-2xl">
          <h2 className="titulo-h2 font-serif font-bold text-base">
            Videos, entrevistas y recorridas
          </h2>
          <p className="texto-cuerpo mt-4 text-neutro-secundario">
            Charlas en medios locales, encuentros con vecinos y orientación legal práctica para
            toda la comunidad.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <a
            href={videoPrincipal.urlExterna}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Ver video: ${videoPrincipal.titulo}`}
            className="group relative flex min-h-80 flex-col items-center justify-center overflow-hidden rounded-2xl bg-base p-8 text-center text-white transition-colors hover:bg-base-hover lg:col-span-7 lg:min-h-96"
          >
            <div
              className="pointer-events-none absolute inset-4 rounded-xl border border-dashed border-white/20"
              aria-hidden="true"
            />
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-contraste pl-1 text-white shadow-lg transition-transform group-hover:scale-105">
              <Play className="h-8 w-8 fill-current" aria-hidden="true" />
            </span>
            <p className="texto-auxiliar mt-6 font-bold text-acento-suave">
              {videoPrincipal.tipo} · {videoPrincipal.duracion}
            </p>
            <h3 className="titulo-h3 mt-2 max-w-lg font-serif font-bold text-white">
              {videoPrincipal.titulo}
            </h3>
            <p className="texto-cuerpo mt-4 max-w-md text-white/80">
              {videoPrincipal.descripcion}
            </p>
          </a>

          <div className="flex flex-col justify-between divide-y divide-neutro-borde lg:col-span-5">
            {otrosVideos.map((video) => (
              <article key={video.id} className="py-6 first:pt-0 last:pb-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="texto-auxiliar font-bold text-contraste">
                    {video.tipo}
                  </span>
                  <span className="texto-auxiliar text-neutro-secundario">
                    {video.duracion}
                  </span>
                </div>
                <h3 className="mt-2 font-serif text-xl font-bold text-base">
                  <a
                    href={video.urlExterna}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-start gap-2 transition-colors hover:text-contraste"
                  >
                    <span>{video.titulo}</span>
                    <ExternalLink className="mt-1 h-4 w-4 shrink-0 text-acento" aria-hidden="true" />
                  </a>
                </h3>
                <p className="texto-cuerpo mt-2 text-neutro-secundario">
                  {video.descripcion}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
