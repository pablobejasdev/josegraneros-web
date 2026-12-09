import { CheckCircle2 } from 'lucide-react';
import { AnimarAlVer } from '@/components/ui/AnimarAlVer';
import { DATOS_SORTEO } from '@/data/contenidoSitio';

/**
 * Pasos de participación y aclaraciones oficiales del sorteo.
 */
export function InstruccionesSorteo() {
  return (
    <section className="border-t border-neutro-borde bg-neutro-superficie/70 py-16 lg:py-24">
      <div className="mx-auto grid w-[94%] max-w-[1400px] grid-cols-1 items-start gap-12 lg:w-full lg:grid-cols-12 lg:gap-16 lg:px-10">
        <AnimarAlVer className="lg:col-span-7">
          <h2 className="titulo-h2 font-festiva font-bold text-base">¿Cómo participar?</h2>

          <ol className="mt-8 space-y-7">
            {DATOS_SORTEO.pasos.map((paso) => (
              <li key={paso.numero} className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-contraste font-festiva text-2xl font-bold text-white">
                  {paso.numero}
                </span>
                <div>
                  <h3 className="font-serif text-2xl font-bold text-base sm:text-[1.65rem]">
                    {paso.titulo}
                  </h3>
                  <p className="mt-2 text-lg leading-relaxed text-neutro-texto sm:text-xl">
                    {paso.descripcion}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </AnimarAlVer>

        <AnimarAlVer retrasoMs={140} className="lg:col-span-5">
          <div className="rounded-2xl border-l-8 border-contraste bg-neutro-fondo p-6 shadow-xs sm:p-8">
            <h3 className="font-festiva text-2xl font-bold text-contraste sm:text-3xl">
              Aclaraciones importantes
            </h3>
            <ul className="mt-5 space-y-4">
              {DATOS_SORTEO.aclaraciones.map((aclaracion) => (
                <li
                  key={aclaracion}
                  className="flex items-start gap-3 text-lg leading-relaxed font-medium text-neutro-texto sm:text-xl"
                >
                  <CheckCircle2
                    className="mt-1 h-6 w-6 shrink-0 text-contraste"
                    aria-hidden="true"
                  />
                  <span>{aclaracion}</span>
                </li>
              ))}
            </ul>
          </div>
        </AnimarAlVer>
      </div>
    </section>
  );
}
