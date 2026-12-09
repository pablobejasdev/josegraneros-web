import { EspacioFoto } from '@/components/ui/EspacioFoto';
import { IDENTIDAD, QUIEN_SOY } from '@/data/contenidoSitio';

/**
 * Sección biográfica y de valores de Jose Graneros.
 */
export function SeccionQuienSoy() {
  const totalParrafos = QUIEN_SOY.parrafos.length;

  return (
    <section
      id="quien-soy"
      className="bg-neutro-fondo py-16 lg:pt-20 lg:pb-24"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-start gap-12 px-4 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-16">
        <div className="order-2 lg:sticky lg:top-28 lg:order-1 lg:col-span-5">
          <EspacioFoto
            rutaImagen={QUIEN_SOY.rutaFoto}
            textoAlternativo={`Retrato cercano de ${IDENTIDAD.nombre}`}
            tituloPendiente={QUIEN_SOY.textoFoto}
            detallePendiente={QUIEN_SOY.detalleFoto}
            esRetrato
            esRetratoRecortado
            claseContenedor="aspect-[4/4.4]"
          />
        </div>

        <div className="order-1 lg:order-2 lg:col-span-7">
          <h2 className="titulo-h2 font-serif font-bold text-base">{QUIEN_SOY.titulo}</h2>
          <p className="titulo-h3 mt-6 font-serif font-medium text-base">
            {QUIEN_SOY.introduccion}
          </p>

          <div className="mt-6 space-y-4">
            {QUIEN_SOY.parrafos.map((parrafo, indice) => {
              const esCierre = indice === totalParrafos - 1;
              return (
                <p
                  key={parrafo.slice(0, 24)}
                  className={`texto-cuerpo text-base ${esCierre ? 'pt-2 font-semibold' : ''}`}
                >
                  {parrafo}
                </p>
              );
            })}
          </div>

          <div className="mt-8 border-t border-neutro-borde pt-8">
            <dl className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              {QUIEN_SOY.valores.map((valor) => (
                <div key={valor.id} className="border-l-2 border-contraste pl-4">
                  <dt className="font-serif text-base font-bold text-base">{valor.titulo}</dt>
                  <dd className="texto-cuerpo mt-2 text-base/85">
                    {valor.descripcion}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
