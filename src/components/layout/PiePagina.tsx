import Image from 'next/image';
import Link from 'next/link';
import { BraceyLogo } from '@/components/ui/BraceyLogo';
import { IDENTIDAD, PORTADA_PRINCIPAL } from '@/data/contenidoSitio';
import { CONFIGURACION_SITIO, obtenerUrlWhatsApp } from '@/lib/configuracion';

const ENLACES_PIE = [
  { etiqueta: 'Inicio', href: '/#inicio' },
  { etiqueta: 'Quién soy', href: '/#quien-soy' },
  { etiqueta: 'Medios', href: '/#medios' },
  { etiqueta: 'Obras y propuestas', href: '/#obras' },
] as const;

function IconoInstagram() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function IconoFacebook() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
      <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.6-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8.2v3h2.5V21h2.8Z" />
    </svg>
  );
}

function IconoWhatsApp() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2a9.9 9.9 0 0 0-8.46 15.05L2 22l5.1-1.54A9.92 9.92 0 1 0 12.04 2Zm5.77 14.02c-.24.68-1.42 1.3-1.97 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.37-5.15-4.57-.15-.2-1.23-1.64-1.23-3.13 0-1.48.77-2.21 1.05-2.51.27-.3.6-.38.8-.38h.58c.19 0 .44-.07.69.52.25.6.86 2.1.94 2.25.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.3.31-.13.61.18.3.78 1.29 1.68 2.09 1.15 1.03 2.13 1.35 2.43 1.5.3.15.48.13.66-.07.18-.2.75-.88.95-1.18.2-.3.4-.25.67-.15.28.1 1.75.83 2.05.98.3.15.5.22.58.35.07.12.07.72-.17 1.4Z" />
    </svg>
  );
}

/**
 * Pie de página institucional común a todas las secciones del sitio.
 */
export function PiePagina() {
  const urlWhatsApp = obtenerUrlWhatsApp(
    'Hola equipo de Jose Graneros, les escribo desde el sitio web.'
  );

  return (
    <footer className="bg-base text-white">
      <div className="mx-auto flex w-[94%] max-w-[1400px] flex-col items-center gap-10 py-14 text-center lg:w-full lg:flex-row lg:items-center lg:justify-between lg:px-12 lg:text-left">
        {/* Logo protagonista (25% del ancho del viewport en escritorio) y slogan */}
        <div className="flex flex-col items-center">
          <Image
            src={IDENTIDAD.rutaLogo}
            alt={`Sello oficial ${IDENTIDAD.nombre}`}
            width={360}
            height={360}
            className="h-auto w-[44vw] max-w-[200px] object-contain lg:w-[25vw] lg:max-w-[340px]"
          />
          <p className="slogan-naranja-animado mt-3 font-manuscrita text-2xl uppercase [word-spacing:0.12em] sm:text-3xl">
            {PORTADA_PRINCIPAL.slogan}
          </p>
        </div>

        {/* Navegación principal fija apilada en vertical */}
        <nav aria-label="Navegación del pie de página" className="flex flex-col gap-3">
          {ENLACES_PIE.map((enlace) => (
            <Link
              key={enlace.href}
              href={enlace.href}
              className="text-lg font-semibold text-white/90 transition-colors hover:text-acento-suave"
            >
              {enlace.etiqueta}
            </Link>
          ))}
        </nav>

        {/* Logos de redes sociales oficiales */}
        <div className="flex items-center gap-4">
          <a
            href={CONFIGURACION_SITIO.redes.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram de Jose Graneros"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:border-contraste hover:bg-contraste"
          >
            <IconoInstagram />
          </a>
          <a
            href={CONFIGURACION_SITIO.redes.facebook}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook de Jose Graneros"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:border-contraste hover:bg-contraste"
          >
            <IconoFacebook />
          </a>
          <a
            href={urlWhatsApp}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp de Jose Graneros"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:border-contraste hover:bg-contraste"
          >
            <IconoWhatsApp />
          </a>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto flex w-[94%] max-w-[1400px] flex-col items-center justify-center gap-3 py-6 sm:flex-row lg:w-full lg:px-12">
          <span className="texto-auxiliar text-white/75">Sitio web desarrollado por</span>
          <a
            href={CONFIGURACION_SITIO.urlDesarrollador}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Sitio web desarrollado por Pablo Bejas — Visitar sitio web"
            className="inline-flex items-center rounded-lg px-2 py-1 transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acento"
          >
            <BraceyLogo size={36} showText />
          </a>
        </div>
      </div>
    </footer>
  );
}
