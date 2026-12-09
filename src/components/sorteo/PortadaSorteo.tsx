import Image from 'next/image';
import { CalendarDays, MapPin } from 'lucide-react';
import { DATOS_SORTEO, IDENTIDAD, PORTADA_PRINCIPAL } from '@/data/contenidoSitio';

/**
 * Portada a pantalla completa sobre fondo crema cálido: en escritorio muestra
 * el sello con foto y el slogan centrados a la izquierda, y el título, moto,
 * Papá Noel y fecha/lugar a la derecha; en móvil prioriza el bloque del sorteo.
 */
export function PortadaSorteo() {
  const moto = DATOS_SORTEO.premios[0];

  return (
    <section className="relative flex min-h-dvh w-full items-start overflow-hidden bg-neutro-superficie pt-22 pb-14 text-base sm:pt-26 lg:items-center lg:pt-24 lg:pb-16">
      <div className="mx-auto grid w-[94%] max-w-[1440px] grid-cols-1 items-center gap-10 lg:w-full lg:grid-cols-2 lg:gap-10 lg:px-8">
        {/* Bloque del sorteo: primero en móvil, mitad derecha en computadora */}
        <div className="order-1 flex flex-col items-center text-center lg:order-2">
          <h1
            style={{ animationDelay: '60ms' }}
            className="animar-sorteo-arriba titulo-h1 font-festiva font-bold tracking-tight text-contraste"
          >
            {DATOS_SORTEO.titulo}
          </h1>

          <div className="relative mt-4 flex min-h-72 w-full items-center justify-center sm:min-h-88 lg:mt-6">
            <div
              className="pointer-events-none absolute h-72 w-72 rounded-full bg-acento-suave/80 blur-3xl sm:h-96 sm:w-96"
              aria-hidden="true"
            />
            <div className="relative z-10 flex w-full items-end justify-center px-[5px] sm:px-0">
              {moto ? (
                <Image
                  src={moto.rutaImagen}
                  alt={moto.titulo}
                  width={820}
                  height={693}
                  priority
                  style={{ animationDelay: '180ms' }}
                  className="animar-sorteo-izquierda h-auto w-[64%] object-contain drop-shadow-xl sm:h-[340px] sm:w-auto lg:h-[420px]"
                />
              ) : null}
              <Image
                src={DATOS_SORTEO.rutaPapaNoel}
                alt={`Papá Noel del ${DATOS_SORTEO.titulo} de ${IDENTIDAD.nombre}`}
                width={560}
                height={654}
                priority
                style={{ animationDelay: '320ms' }}
                className="animar-sorteo-derecha -ml-[14%] h-auto w-[46%] object-contain drop-shadow-xl sm:-ml-12 sm:h-[320px] sm:w-auto lg:h-[395px]"
              />
            </div>
          </div>

          <div
            style={{ animationDelay: '460ms' }}
            className="animar-sorteo-arriba mt-6 flex w-full max-w-lg flex-col gap-4 rounded-2xl border-2 border-dashed border-contraste bg-neutro-fondo px-5 py-4 text-left text-base shadow-sm lg:w-auto lg:max-w-none lg:flex-row lg:items-center lg:gap-6 lg:px-6"
          >
            <div className="flex items-center gap-3">
              <CalendarDays
                className="h-5 w-5 shrink-0 text-contraste"
                aria-hidden="true"
              />
              <div>
                <span className="texto-auxiliar block font-bold uppercase tracking-wide text-contraste">
                  Fecha
                </span>
                <strong className="font-festiva text-xl font-bold text-base">
                  {DATOS_SORTEO.fecha}
                </strong>
              </div>
            </div>

            <div className="flex items-center gap-3 border-t border-contraste/20 pt-3 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
              <MapPin
                className="h-5 w-5 shrink-0 text-contraste"
                aria-hidden="true"
              />
              <div>
                <span className="texto-auxiliar block font-bold uppercase tracking-wide text-contraste">
                  Lugar
                </span>
                <p className="texto-cuerpo font-bold text-base">{DATOS_SORTEO.lugar}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Logo grande con foto y slogan: segundo en móvil, centrado en la mitad izquierda en computadora */}
        <div className="order-2 flex flex-col items-center justify-center px-[5px] text-center sm:px-0 lg:order-1">
          <Image
            src={DATOS_SORTEO.rutaLogoSorteo}
            alt={`Logo oficial con foto de ${IDENTIDAD.nombre} ${IDENTIDAD.cargo}`}
            width={520}
            height={520}
            priority
            style={{ animationDelay: '140ms' }}
            className="animar-sorteo-zoom h-auto w-[78vw] max-w-[340px] object-contain drop-shadow-[0_14px_28px_rgba(19,38,58,0.18)] sm:h-[390px] sm:w-[390px] sm:max-w-none lg:h-[520px] lg:w-[520px]"
          />

          <div
            style={{ animationDelay: '360ms' }}
            className="animar-sorteo-arriba mt-6 flex w-fit flex-col items-center"
          >
            <p className="titulo-h2 slogan-naranja-sobre-claro font-manuscrita uppercase [word-spacing:0.12em]">
              {PORTADA_PRINCIPAL.slogan}
            </p>
            <svg
              viewBox="0 0 280 16"
              fill="none"
              aria-hidden="true"
              className="-mt-1 h-4 w-64 sm:w-72 lg:w-80"
            >
              <defs>
                <linearGradient id="trazo-slogan-sorteo" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#EE5308" />
                  <stop offset="65%" stopColor="#FF7A2E" />
                  <stop offset="100%" stopColor="#F5C242" />
                </linearGradient>
              </defs>
              <path
                d="M4 11 C74 3, 186 2, 274 9"
                stroke="url(#trazo-slogan-sorteo)"
                strokeWidth="4"
                strokeLinecap="round"
                className="trazo-slogan-animado"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
