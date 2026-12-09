'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

interface PropiedadesAnimarAlVer {
  children: ReactNode;
  retrasoMs?: number;
  className?: string;
}

/**
 * Revela suavemente su contenido al entrar en el viewport del usuario.
 */
export function AnimarAlVer({
  children,
  retrasoMs = 0,
  className = '',
}: PropiedadesAnimarAlVer) {
  const contenedorRef = useRef<HTMLDivElement>(null);
  const [esVisible, setEsVisible] = useState(false);

  useEffect(() => {
    const elemento = contenedorRef.current;
    if (!elemento) return;

    const prefiereMovimientoReducido = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefiereMovimientoReducido) {
      setEsVisible(true);
      return;
    }

    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada?.isIntersecting) {
          setEsVisible(true);
          observador.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observador.observe(elemento);
    return () => observador.disconnect();
  }, []);

  return (
    <div
      ref={contenedorRef}
      style={{ transitionDelay: `${retrasoMs}ms` }}
      className={`transition-all duration-700 ease-out ${
        esVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      } ${className}`.trim()}
    >
      {children}
    </div>
  );
}
