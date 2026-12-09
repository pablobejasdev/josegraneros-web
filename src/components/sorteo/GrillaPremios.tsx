import Image from 'next/image';
import { AnimarAlVer } from '@/components/ui/AnimarAlVer';
import { DATOS_SORTEO } from '@/data/contenidoSitio';

/**
 * Listado vertical (uno debajo de otro) de los premios del Gran Sorteo Navideño.
 */
export function GrillaPremios() {
  return (
    <section className="bg-neutro-fondo py-16 lg:py-24">
      <div className="mx-auto w-[94%] max-w-4xl lg:px-8">
        <AnimarAlVer className="text-center">
          <h2 className="titulo-h2 font-festiva font-bold text-base">
            Premios del Gran Sorteo
          </h2>
          <p className="mt-4 text-lg text-neutro-secundario sm:text-xl">
            {DATOS_SORTEO.notaImagenes}
          </p>
        </AnimarAlVer>

        <div className="mt-14 flex flex-col divide-y divide-neutro-borde/80">
          {DATOS_SORTEO.premios.map((premio, indice) => (
            <AnimarAlVer
              key={premio.id}
              retrasoMs={indice * 120}
              className="flex flex-col items-center gap-6 py-10 text-center first:pt-0 last:pb-0 md:flex-row md:gap-12 md:text-left"
            >
              <div className="flex h-60 w-full shrink-0 items-center justify-center sm:h-68 md:w-80">
                <Image
                  src={premio.rutaImagen}
                  alt={premio.titulo}
                  width={360}
                  height={260}
                  className={`w-auto object-contain drop-shadow-md transition-transform duration-300 hover:scale-105 ${
                    premio.esPrincipal ? 'max-h-60 sm:max-h-68' : 'max-h-52 sm:max-h-60'
                  }`}
                />
              </div>

              <div className="flex flex-col items-center md:items-start">
                <span
                  className={`inline-block rounded-full px-5 py-1.5 font-festiva text-[15px] font-bold text-white sm:text-[17px] ${
                    premio.esPrincipal ? 'bg-contraste' : 'bg-base'
                  }`}
                >
                  {premio.ordenEtiqueta}
                </span>
                <h3 className="mt-4 font-festiva text-3xl font-bold leading-tight text-base sm:text-4xl">
                  {premio.titulo}
                </h3>
                <p className="mt-3 max-w-xl text-xl leading-relaxed text-neutro-texto sm:text-2xl">
                  {premio.descripcion}
                </p>
              </div>
            </AnimarAlVer>
          ))}
        </div>

        <AnimarAlVer retrasoMs={220}>
          <p className="mt-12 border-t-2 border-dashed border-neutro-borde pt-8 text-center font-festiva text-2xl font-bold text-contraste sm:text-3xl">
            {DATOS_SORTEO.premiosAdicionales}
          </p>
        </AnimarAlVer>
      </div>
    </section>
  );
}
