import React, { useId } from "react";

const RELACION_ASPECTO_ISOTIPO = 144 / 212;
const TAMANO_POR_DEFECTO = 120;
const COLOR_NEON_POR_DEFECTO = "#29B6F6";
const COLOR_TEXTO_POR_DEFECTO = "#FFFFFF";
const COLOR_SUBTITULO_POR_DEFECTO = "#94A3B8";

type VariablesEstiloBracey = React.CSSProperties & {
  "--bracey-color"?: string;
  "--bracey-texto"?: string;
  "--bracey-subtitulo"?: string;
};

export interface PropiedadesBraceyLogo {
  /** Altura base del isotipo en píxeles (el ancho escala proporcionalmente). */
  size?: number;
  /** Muestra el bloque tipográfico "PABLO BEJAS" y subtítulo al lado de Bracey. */
  showText?: boolean;
  /** Color principal de trazos, resplandor neón y apellido "BEJAS". */
  color?: string;
  /** Activa el efecto de resplandor neón (recomendado false en fondos claros). */
  glow?: boolean;
  /** Color del texto "PABLO" cuando showText es true. */
  textColor?: string;
  /** Color del subtítulo técnico cuando showText es true. */
  subtitleColor?: string;
  /** Habilita o pausa la animación de Bracey. */
  animate?: boolean;
  /** Clases CSS opcionales del proyecto receptor. */
  className?: string;
  /** Estilos inline adicionales para el elemento raíz. */
  style?: React.CSSProperties;
}

/**
 * Construye la hoja de estilos encapsulada (sin dependencias de Tailwind)
 * con la coreografía completa de Bracey a 60fps en CSS puro.
 */
function obtenerEstilosPortablesBracey(): string {
  return `
    .bracey-logo-portable {
      display: inline-flex;
      align-items: center;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    }

    .bracey-logo-portable-svg {
      display: block;
      flex-shrink: 0;
      overflow: visible;
    }

    .bracey-logo-portable-svg .bracey-trazo {
      stroke: var(--bracey-color, #29B6F6);
      stroke-width: 6.5;
      stroke-linecap: round;
      stroke-linejoin: round;
      fill: none;
      transition: stroke 0.3s ease;
    }

    .bracey-logo-portable-svg .bracey-relleno {
      fill: var(--bracey-color, #29B6F6);
      transition: fill 0.3s ease;
    }

    .bracey-logo-portable-svg .bracey-flotacion {
      animation: braceyPortFlotacionViva 3.8s ease-in-out infinite;
      will-change: transform;
    }

    .bracey-logo-portable-svg .bracey-cabeza-inclinacion {
      transform-origin: 85px 106px;
      animation: braceyPortInclinacionCabeza 6.4s ease-in-out infinite;
      will-change: transform;
    }

    .bracey-logo-portable-svg .bracey-antena-vaiven {
      transform-origin: 85px 36px;
      animation: braceyPortVaivenAntena 6.4s ease-in-out infinite;
      will-change: transform;
    }

    .bracey-logo-portable-svg .bracey-antena-pulso-glow {
      transform-origin: 85px 14px;
      animation: braceyPortPulsoAntenaGlow 2.4s ease-in-out infinite;
      will-change: transform, filter;
    }

    .bracey-logo-portable-svg .bracey-antena-pulso-simple {
      transform-origin: 85px 14px;
      animation: braceyPortPulsoAntenaSimple 2.4s ease-in-out infinite;
      will-change: transform;
    }

    .bracey-logo-portable-svg .bracey-ojos-parpadeo {
      transform-origin: 85px 70px;
      animation: braceyPortParpadeoNatural 4.8s ease-in-out infinite;
      will-change: transform;
    }

    .bracey-logo-portable-svg .bracey-pupilas-mirada {
      animation: braceyPortMiradaPupilas 6.4s ease-in-out infinite;
      will-change: transform;
    }

    .bracey-logo-portable-svg .bracey-llave-izq {
      transform-origin: 50px 166px;
      animation: braceyPortGestoLlaveIzq 3.6s ease-in-out infinite;
      will-change: transform;
    }

    .bracey-logo-portable-svg .bracey-llave-der {
      transform-origin: 120px 166px;
      animation: braceyPortGestoLlaveDer 3.6s ease-in-out infinite;
      will-change: transform;
    }

    .bracey-logo-portable-texto {
      display: flex;
      flex-direction: column;
      line-height: 1;
      user-select: none;
    }

    .bracey-logo-portable-titulo {
      font-weight: 800;
      letter-spacing: -0.02em;
      text-transform: uppercase;
      color: var(--bracey-texto, #FFFFFF);
      white-space: nowrap;
    }

    .bracey-logo-portable-acento {
      color: var(--bracey-color, #29B6F6);
    }

    .bracey-logo-portable-subtitulo {
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: var(--bracey-subtitulo, #94A3B8);
      white-space: nowrap;
    }

    .bracey-sin-animacion .bracey-flotacion,
    .bracey-sin-animacion .bracey-cabeza-inclinacion,
    .bracey-sin-animacion .bracey-antena-vaiven,
    .bracey-sin-animacion .bracey-antena-pulso-glow,
    .bracey-sin-animacion .bracey-antena-pulso-simple,
    .bracey-sin-animacion .bracey-ojos-parpadeo,
    .bracey-sin-animacion .bracey-pupilas-mirada,
    .bracey-sin-animacion .bracey-llave-izq,
    .bracey-sin-animacion .bracey-llave-der {
      animation: none;
    }

    @keyframes braceyPortFlotacionViva {
      0%, 100% {
        transform: translateY(0px);
      }
      50% {
        transform: translateY(-10px);
      }
    }

    @keyframes braceyPortInclinacionCabeza {
      0%, 14%, 100% {
        transform: rotate(0deg) translateY(0px);
      }
      24%, 38% {
        transform: rotate(7deg) translateY(-1px);
      }
      48%, 58% {
        transform: rotate(0deg) translateY(0px);
      }
      68%, 82% {
        transform: rotate(-6deg) translateY(-1px);
      }
      92% {
        transform: rotate(0deg) translateY(0px);
      }
    }

    @keyframes braceyPortVaivenAntena {
      0%, 16%, 100% {
        transform: rotate(0deg);
      }
      28%, 40% {
        transform: rotate(4deg);
      }
      50%, 60% {
        transform: rotate(-1.5deg);
      }
      72%, 84% {
        transform: rotate(-4deg);
      }
      94% {
        transform: rotate(1deg);
      }
    }

    @keyframes braceyPortPulsoAntenaGlow {
      0%, 100% {
        transform: scale(1);
        filter: drop-shadow(0 0 4px var(--bracey-color, #29B6F6));
      }
      50% {
        transform: scale(1.18);
        filter: drop-shadow(0 0 12px var(--bracey-color, #29B6F6));
      }
    }

    @keyframes braceyPortPulsoAntenaSimple {
      0%, 100% {
        transform: scale(1);
      }
      50% {
        transform: scale(1.18);
      }
    }

    @keyframes braceyPortParpadeoNatural {
      0%, 44%, 51%, 100% {
        transform: scaleY(1);
      }
      46%, 49% {
        transform: scaleY(0.1);
      }
    }

    @keyframes braceyPortMiradaPupilas {
      0%, 12%, 100% {
        transform: translate(0px, 0px);
      }
      22%, 38% {
        transform: translate(2.2px, -0.5px);
      }
      48%, 58% {
        transform: translate(0px, 0px);
      }
      66%, 82% {
        transform: translate(-2.2px, -0.5px);
      }
      92% {
        transform: translate(0px, 0px);
      }
    }

    @keyframes braceyPortGestoLlaveIzq {
      0%, 100% {
        transform: translate(0px, 0px) rotate(0deg);
      }
      50% {
        transform: translate(-6px, -2.5px) rotate(-6deg);
      }
    }

    @keyframes braceyPortGestoLlaveDer {
      0%, 100% {
        transform: translate(0px, 0px) rotate(0deg);
      }
      50% {
        transform: translate(6px, -2.5px) rotate(6deg);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .bracey-logo-portable-svg .bracey-flotacion,
      .bracey-logo-portable-svg .bracey-cabeza-inclinacion,
      .bracey-logo-portable-svg .bracey-antena-vaiven,
      .bracey-logo-portable-svg .bracey-antena-pulso-glow,
      .bracey-logo-portable-svg .bracey-antena-pulso-simple,
      .bracey-logo-portable-svg .bracey-ojos-parpadeo,
      .bracey-logo-portable-svg .bracey-pupilas-mirada,
      .bracey-logo-portable-svg .bracey-llave-izq,
      .bracey-logo-portable-svg .bracey-llave-der {
        animation: none;
      }
    }
  `;
}

const ESTILOS_PORTABLES_BRACEY = obtenerEstilosPortablesBracey();

/**
 * BraceyLogo — Componente React 100% portable y autocontenido de la marca personal
 * de Pablo Bejas (cero dependencias externas, no requiere Tailwind ni CSS global).
 *
 * Ejemplos de uso rápido en cualquier proyecto React / Next.js / Vite:
 *
 * 1. Solo isotipo (fondo oscuro, 120px por defecto):
 *    <BraceyLogo />
 *
 * 2. Firma completa para footer oscuro:
 *    <BraceyLogo size={48} showText />
 *
 * 3. Firma completa sobre fondo blanco/claro:
 *    <BraceyLogo size={48} showText color="#0284C7" textColor="#0F172A" subtitleColor="#475569" glow={false} />
 */
export function BraceyLogo({
  size = TAMANO_POR_DEFECTO,
  showText = false,
  color = COLOR_NEON_POR_DEFECTO,
  glow = true,
  textColor = COLOR_TEXTO_POR_DEFECTO,
  subtitleColor = COLOR_SUBTITULO_POR_DEFECTO,
  animate = true,
  className = "",
  style,
}: PropiedadesBraceyLogo) {
  const identificadorUnico = useId().replace(/:/g, "");
  const idFiltroNeon = `bracey-neon-${identificadorUnico}`;
  const anchoCalculado = Math.round(size * RELACION_ASPECTO_ISOTIPO);
  const claseAnimacion = animate ? "" : "bracey-sin-animacion";
  const clasePulsoAntena = glow
    ? "bracey-antena-pulso-glow"
    : "bracey-antena-pulso-simple";

  const variablesEstilo: VariablesEstiloBracey = {
    "--bracey-color": color,
    "--bracey-texto": textColor,
    "--bracey-subtitulo": subtitleColor,
  };

  const estiloRaiz: VariablesEstiloBracey = {
    ...variablesEstilo,
    ...style,
  };

  const isotipoSvg = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="28 10 144 212"
      width={anchoCalculado}
      height={size}
      fill="none"
      role="img"
      aria-label="Bracey, logo animado Pablo Bejas"
      style={showText ? undefined : estiloRaiz}
      className={`bracey-logo-portable-svg ${claseAnimacion} ${showText ? "" : className}`.trim()}
    >
      <defs>
        {glow && (
          <filter
            id={idFiltroNeon}
            x="-50%"
            y="-50%"
            width="200%"
            height="200%"
          >
            <feGaussianBlur
              in="SourceGraphic"
              stdDeviation="3.5"
              result="desenfoqueNeon"
            />
            <feMerge>
              <feMergeNode in="desenfoqueNeon" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        )}
        <style>{ESTILOS_PORTABLES_BRACEY}</style>
      </defs>

      <g className="bracey-flotacion">
        <g
          transform="translate(15, 10)"
          filter={glow ? `url(#${idFiltroNeon})` : undefined}
        >
          {/* Conjunto solidario de cabeza y antena */}
          <g className="bracey-cabeza-inclinacion">
            <g id="robot-antena" className="bracey-antena-vaiven">
              <line className="bracey-trazo" x1="85" y1="36" x2="85" y2="18" />
              <circle
                className={`bracey-relleno ${clasePulsoAntena}`}
                cx="85"
                cy="14"
                r="8"
              />
            </g>

            <g id="robot-cabeza">
              <rect
                className="bracey-trazo"
                x="18"
                y="58"
                width="10"
                height="24"
                rx="5"
              />
              <rect
                className="bracey-trazo"
                x="142"
                y="58"
                width="10"
                height="24"
                rx="5"
              />
              <rect
                className="bracey-trazo"
                x="28"
                y="36"
                width="114"
                height="68"
                rx="22"
              />

              <g id="robot-ojos" className="bracey-ojos-parpadeo">
                <circle
                  className="bracey-trazo"
                  cx="62"
                  cy="70"
                  r="10"
                  strokeWidth="5.5"
                />
                <circle
                  className="bracey-trazo"
                  cx="108"
                  cy="70"
                  r="10"
                  strokeWidth="5.5"
                />
                <g className="bracey-pupilas-mirada">
                  <circle className="bracey-relleno" cx="62" cy="70" r="4.5" />
                  <circle className="bracey-relleno" cx="108" cy="70" r="4.5" />
                </g>
              </g>

              <path
                className="bracey-trazo"
                d="M 71 85 Q 85 96 99 85"
                strokeWidth="5.5"
              />
            </g>
          </g>

          {/* Torso izquierdo: llave de apertura { */}
          <g id="llave-izq" className="bracey-llave-izq">
            <path
              className="bracey-trazo"
              d="M 64 126 C 52 126, 46 135, 46 148 C 46 158, 44 163, 31 166 C 44 169, 46 174, 46 184 C 46 197, 52 206, 64 206"
              strokeWidth="7"
            />
          </g>

          {/* Torso derecho: llave de cierre } */}
          <g id="llave-der" className="bracey-llave-der">
            <path
              className="bracey-trazo"
              d="M 106 126 C 118 126, 124 135, 124 148 C 124 158, 126 163, 139 166 C 126 169, 124 174, 124 184 C 124 197, 118 206, 106 206"
              strokeWidth="7"
            />
          </g>
        </g>
      </g>
    </svg>
  );

  if (!showText) {
    return isotipoSvg;
  }

  const tamanoTitulo = Math.max(14, Math.round(size * 0.24));
  const tamanoSubtitulo = Math.max(9, Math.round(size * 0.088));
  const separacionHorizontal = Math.max(10, Math.round(size * 0.14));
  const separacionSubtitulo = Math.max(4, Math.round(size * 0.055));

  return (
    <div
      className={`bracey-logo-portable ${claseAnimacion} ${className}`.trim()}
      style={{ gap: `${separacionHorizontal}px`, ...estiloRaiz }}
    >
      {isotipoSvg}
      <div className="bracey-logo-portable-texto">
        <span
          className="bracey-logo-portable-titulo"
          style={{ fontSize: `${tamanoTitulo}px` }}
        >
          PABLO <span className="bracey-logo-portable-acento">BEJAS</span>
        </span>
        <span
          className="bracey-logo-portable-subtitulo"
          style={{
            fontSize: `${tamanoSubtitulo}px`,
            marginTop: `${separacionSubtitulo}px`,
          }}
        >
          FULL STACK &amp; SOFTWARE ARCHITECTURE
        </span>
      </div>
    </div>
  );
}

export default BraceyLogo;
