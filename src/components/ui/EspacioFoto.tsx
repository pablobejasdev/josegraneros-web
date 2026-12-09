import Image from 'next/image';
import { Camera, UserRound } from 'lucide-react';

interface EspacioFotoProps {
  rutaImagen: string | null;
  textoAlternativo: string;
  tituloPendiente: string;
  detallePendiente?: string;
  esRetrato?: boolean;
  esRetratoRecortado?: boolean;
  claseContenedor?: string;
}

/**
 * Muestra la fotografía real cuando está disponible o un contenedor editorial
 * limpio preparado para reemplazar la imagen sin alterar la diagramación.
 */
export function EspacioFoto({
  rutaImagen,
  textoAlternativo,
  tituloPendiente,
  detallePendiente,
  esRetrato = false,
  esRetratoRecortado = false,
  claseContenedor = 'aspect-[4/3]',
}: EspacioFotoProps) {
  if (rutaImagen) {
    if (esRetratoRecortado) {
      return (
        <div
          className={`relative w-full overflow-hidden rounded-2xl border border-neutro-borde border-b-4 border-b-contraste bg-gradient-to-b from-neutro-superficie via-[#FCEFE6] to-neutro-borde/70 ${claseContenedor}`}
        >
          <Image
            src={rutaImagen}
            alt={textoAlternativo}
            fill
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="object-contain object-bottom px-4 pt-6 drop-shadow-[0_12px_24px_rgba(19,38,58,0.18)]"
          />
        </div>
      );
    }

    return (
      <div
        className={`relative w-full overflow-hidden rounded-2xl bg-neutro-superficie ${claseContenedor}`}
      >
        <Image
          src={rutaImagen}
          alt={textoAlternativo}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-neutro-borde bg-neutro-superficie p-8 text-center ${claseContenedor}`}
      role="img"
      aria-label={textoAlternativo}
    >
      <div
        className="pointer-events-none absolute inset-4 rounded-xl border border-dashed border-base/20"
        aria-hidden="true"
      />
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-neutro-fondo text-base/60 shadow-xs">
        {esRetrato ? (
          <UserRound className="h-8 w-8" aria-hidden="true" />
        ) : (
          <Camera className="h-8 w-8" aria-hidden="true" />
        )}
      </div>
      <p className="mt-4 max-w-xs font-serif text-base font-semibold text-base">
        {tituloPendiente}
      </p>
      {detallePendiente ? (
        <p className="texto-auxiliar mt-2 max-w-xs text-neutro-secundario">
          {detallePendiente}
        </p>
      ) : null}
    </div>
  );
}
