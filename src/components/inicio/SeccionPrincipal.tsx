import Image from 'next/image';
import Link from 'next/link';
import { ACCESOS_PORTADA, IDENTIDAD, PORTADA_PRINCIPAL } from '@/data/contenidoSitio';

/**
 * Portada principal: fotografía natural de El Manantial con velo azul limpio,
 * identidad sin texto extra, slogan manuscrito «Nos une lo mismo» en naranja
 * con brillo animado y trazo pincelado, retrato oficial sin tarjeta y franja
 * flotante de tres accesos directos.
 */
export function SeccionPrincipal() {
  return (
    <section id="inicio" className="bg-contraste pb-10 lg:pb-12">
      <div className="relative overflow-hidden bg-base lg:h-[664px]">
        <Image
          src={PORTADA_PRINCIPAL.rutaFondoPrincipal}
          alt={`Paisaje natural arbolado de ${IDENTIDAD.localidad}`}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_45%]"
        />

        {/* Velo cinematográfico limpio en azul institucional para contraste sin teñir el paisaje de naranja */}
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            backgroundImage:
              'linear-gradient(100deg, rgba(19, 38, 58, 0.88) 0%, rgba(19, 38, 58, 0.64) 48%, rgba(19, 38, 58, 0.16) 100%)',
          }}
        />

        <div className="relative z-10 mx-auto grid h-full w-full max-w-7xl grid-cols-1 items-end gap-8 px-4 pt-28 sm:px-8 sm:pt-32 lg:grid-cols-12 lg:items-center lg:gap-8 lg:px-16 lg:pt-24">
          {/* Bloque de identidad protagonista y slogan naranja debajo del cargo */}
          <div className="flex flex-col text-left lg:col-span-7 lg:pb-8">
            <h1 className="titulo-h1 font-sans font-bold tracking-tight text-white drop-shadow-[0_4px_20px_rgba(19,38,58,0.45)]">
              {PORTADA_PRINCIPAL.nombreDestacado}
            </h1>

            <p className="titulo-h3 mt-4 font-sans font-semibold text-acento-claro">
              <span className="block sm:inline">{IDENTIDAD.cargo}</span>
              <span className="hidden sm:inline"> · </span>
              <span className="block sm:inline">{IDENTIDAD.localidad}</span>
            </p>

            <div className="mt-6 w-fit">
              <p className="titulo-h2 slogan-naranja-animado font-manuscrita uppercase [word-spacing:0.12em]">
                {PORTADA_PRINCIPAL.slogan}
              </p>
              <svg
                viewBox="0 0 280 16"
                fill="none"
                aria-hidden="true"
                className="-mt-1 h-4 w-72 sm:w-80 lg:w-96"
              >
                <defs>
                  <linearGradient id="trazo-slogan" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#EE5308" />
                    <stop offset="65%" stopColor="#FF7A2E" />
                    <stop offset="100%" stopColor="#F5C242" />
                  </linearGradient>
                </defs>
                <path
                  d="M4 11 C74 3, 186 2, 274 9"
                  stroke="url(#trazo-slogan)"
                  strokeWidth="4"
                  strokeLinecap="round"
                  className="trazo-slogan-animado"
                />
              </svg>
            </div>
          </div>

          {/* Retrato PNG recortado sin tarjeta, apoyado sobre el borde inferior */}
          <div className="flex h-full items-end justify-center lg:col-span-5 lg:justify-end">
            <Image
              src={PORTADA_PRINCIPAL.rutaFotoPrincipal}
              alt={`Retrato de ${IDENTIDAD.nombre}, ${IDENTIDAD.cargo} de ${IDENTIDAD.localidad}`}
              width={960}
              height={1643}
              priority
              className="h-[384px] w-auto object-contain object-bottom drop-shadow-[0_12px_28px_rgba(19,38,58,0.36)] sm:h-[448px] lg:h-[544px]"
            />
          </div>
        </div>
      </div>

      {/* Franja flotante de tres accesos directos en blanco sobre banda naranja oficial */}
      <div className="relative z-20 mx-auto -mt-6 w-full max-w-7xl px-4 sm:-mt-8 sm:px-8 lg:-mt-12 lg:px-16">
        <div className="grid grid-cols-1 overflow-hidden rounded-lg border border-neutro-borde border-t-4 border-t-base bg-neutro-fondo shadow-[0_12px_32px_rgba(19,38,58,0.2)] md:grid-cols-3">
          {ACCESOS_PORTADA.map((acceso, indice) => {
            const esUltimo = indice === ACCESOS_PORTADA.length - 1;
            return (
              <Link
                key={acceso.id}
                href={acceso.href}
                className={`group flex flex-col gap-1 p-6 transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-acento lg:px-8 lg:py-6 ${
                  esUltimo
                    ? 'bg-neutro-superficie hover:bg-acento-suave/60'
                    : 'border-b border-neutro-borde hover:bg-neutro-superficie/70 md:border-r md:border-b-0'
                }`}
              >
                <span className="texto-auxiliar font-bold tracking-widest text-contraste uppercase">
                  {acceso.etiqueta}
                </span>
                <span className="texto-cuerpo font-bold text-base transition-colors group-hover:text-contraste">
                  {acceso.titulo}
                </span>
                <span className="texto-auxiliar text-neutro-secundario">
                  {acceso.descripcion}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
