'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { ENLACES_NAVEGACION, IDENTIDAD } from '@/data/contenidoSitio';

interface BarraNavegacionProps {
  rutaActiva?: '/' | '/sorteo';
}

interface MenuMovilProps {
  alCerrar: () => void;
}

const ENLACES_FIJOS = ENLACES_NAVEGACION.filter((enlace) => !enlace.esDestacado);
const ENLACES_PROVISORIOS = ENLACES_NAVEGACION.filter((enlace) => enlace.esDestacado);

/**
 * Panel flotante desplegable en naranja oficial (#EE5308) para navegación en celulares.
 */
function MenuMovilFlotante({ alCerrar }: MenuMovilProps) {
  return (
    <nav
      aria-label="Navegación móvil"
      className="mt-2 flex flex-col gap-2 rounded-2xl border border-white/25 bg-contraste/95 p-4 shadow-2xl backdrop-blur-lg lg:hidden"
    >
      {ENLACES_FIJOS.map((enlace) => (
        <Link
          key={enlace.href}
          href={enlace.href}
          onClick={alCerrar}
          className="rounded-xl px-4 py-3 font-semibold text-white transition-colors hover:bg-contraste-hover"
        >
          {enlace.etiqueta}
        </Link>
      ))}

      {ENLACES_PROVISORIOS.length > 0 ? (
        <>
          <div className="my-1 border-t border-white/25" aria-hidden="true" />
          {ENLACES_PROVISORIOS.map((enlace) => (
            <Link
              key={enlace.href}
              href={enlace.href}
              onClick={alCerrar}
              className="rounded-xl bg-base px-4 py-3 font-bold text-white transition-colors hover:bg-base-hover"
            >
              {enlace.etiqueta}
            </Link>
          ))}
        </>
      ) : null}
    </nav>
  );
}

/**
 * Menú fijo flotante superior tipo cápsula en naranja oficial (#EE5308)
 * con efecto backdrop-blur y sombra reforzada al desplazarse por la página.
 */
export function BarraNavegacion({ rutaActiva = '/' }: BarraNavegacionProps) {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [desplazado, setDesplazado] = useState(false);

  useEffect(() => {
    const actualizarScroll = () => setDesplazado(window.scrollY > 24);
    actualizarScroll();
    window.addEventListener('scroll', actualizarScroll, { passive: true });
    return () => window.removeEventListener('scroll', actualizarScroll);
  }, []);

  const cerrarMenu = () => setMenuAbierto(false);

  const claseCapsula = desplazado
    ? 'border-white/35 bg-contraste/96 shadow-[0_16px_40px_rgba(19,38,58,0.34)] backdrop-blur-lg'
    : 'border-white/25 bg-contraste/92 shadow-[0_12px_32px_rgba(19,38,58,0.26)] backdrop-blur-md';

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-40 px-4 sm:px-8">
      <div className="pointer-events-auto mx-auto w-full max-w-7xl">
        <div
          className={`flex h-16 items-center justify-between gap-4 rounded-2xl border px-4 text-white transition-all duration-200 sm:h-20 sm:px-6 lg:px-8 ${claseCapsula}`}
        >
          <Link
            href="/"
            className="flex shrink-0 items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:gap-4"
            onClick={cerrarMenu}
          >
            <Image
              src={IDENTIDAD.rutaLogo}
              alt={`Logotipo oficial ${IDENTIDAD.nombre}`}
              width={56}
              height={56}
              priority
              className="h-11 w-11 shrink-0 object-contain sm:h-14 sm:w-14"
            />
            <div className="leading-tight">
              <span className="block font-sans text-base font-bold tracking-tight text-white sm:text-xl">
                {IDENTIDAD.nombre}
              </span>
              <span className="texto-auxiliar block font-medium text-white/90">
                {IDENTIDAD.cargo} · {IDENTIDAD.localidad}
              </span>
            </div>
          </Link>

          <nav
            aria-label="Navegación principal"
            className="hidden items-center gap-5 lg:flex xl:gap-8"
          >
            {ENLACES_FIJOS.map((enlace) => (
              <Link
                key={enlace.href}
                href={enlace.href}
                className="whitespace-nowrap text-sm font-semibold text-white/95 transition-colors hover:text-base"
              >
                {enlace.etiqueta}
              </Link>
            ))}

            {ENLACES_PROVISORIOS.length > 0 ? (
              <>
                <span className="h-5 w-px bg-white/35" aria-hidden="true" />
                {ENLACES_PROVISORIOS.map((enlace) => {
                  const estaEnSorteo = rutaActiva === '/sorteo' && enlace.href === '/sorteo';
                  return (
                    <Link
                      key={enlace.href}
                      href={enlace.href}
                      className={`whitespace-nowrap rounded-lg px-4 py-2 text-sm font-bold transition-colors ${
                        estaEnSorteo
                          ? 'bg-white text-base'
                          : 'bg-base text-white hover:bg-base-hover'
                      }`}
                    >
                      {enlace.etiqueta}
                    </Link>
                  );
                })}
              </>
            ) : null}
          </nav>

          <button
            type="button"
            onClick={() => setMenuAbierto((prev) => !prev)}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/35 text-white transition-colors hover:bg-contraste-hover lg:hidden"
            aria-label={menuAbierto ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            aria-expanded={menuAbierto}
          >
            {menuAbierto ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {menuAbierto ? <MenuMovilFlotante alCerrar={cerrarMenu} /> : null}
      </div>
    </header>
  );
}
