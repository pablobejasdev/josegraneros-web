'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import { DATOS_SORTEO } from '@/data/contenidoSitio';
import { obtenerUrlWhatsApp } from '@/lib/configuracion';
import { mensajeVecinalSchema } from '@/schemas/mensajeVecinalSchema';
import type { MensajeVecinalRequest } from '@/types/sitio';

type ErroresFormulario = Partial<Record<keyof MensajeVecinalRequest, string>>;

const VALORES_INICIALES: MensajeVecinalRequest = {
  nombre: '',
  barrio: '',
  whatsapp: '',
  mensaje: '',
};

/**
 * Sección combinada de escucha vecinal (con validación Zod + WhatsApp)
 * y acceso promocional al Gran Sorteo Navideño.
 */
export function SeccionEscucha() {
  const [formulario, setFormulario] = useState<MensajeVecinalRequest>(VALORES_INICIALES);
  const [errores, setErrores] = useState<ErroresFormulario>({});
  const [enviado, setEnviado] = useState(false);

  const moto = DATOS_SORTEO.premios[0];
  const bicicleta = DATOS_SORTEO.premios[2];

  const actualizarCampo = (campo: keyof MensajeVecinalRequest, valor: string) => {
    setFormulario((prev) => ({ ...prev, [campo]: valor }));
    if (errores[campo]) {
      setErrores((prev) => ({ ...prev, [campo]: undefined }));
    }
  };

  const manejarEnvio = (evento: React.FormEvent<HTMLFormElement>) => {
    evento.preventDefault();
    const resultado = mensajeVecinalSchema.safeParse(formulario);

    if (!resultado.success) {
      const nuevosErrores: ErroresFormulario = {};
      for (const issue of resultado.error.issues) {
        const clave = issue.path[0] as keyof MensajeVecinalRequest | undefined;
        if (clave && !nuevosErrores[clave]) {
          nuevosErrores[clave] = issue.message;
        }
      }
      setErrores(nuevosErrores);
      return;
    }

    setErrores({});
    setEnviado(true);
  };

  const urlWhatsAppConMensaje = obtenerUrlWhatsApp(
    `Hola Jose Graneros, soy ${formulario.nombre || 'un vecino'} de ${formulario.barrio || 'El Manantial'}. ${formulario.mensaje}`
  );

  return (
    <section
      id="escucha"
      className="border-t border-neutro-borde bg-neutro-superficie py-16 lg:py-24"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-start gap-12 px-4 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-16">
        <div className="lg:col-span-6">
          <h2 className="titulo-h2 font-serif font-bold text-base">Escuchamos tu barrio</h2>
          <p className="texto-cuerpo mt-4 text-neutro-secundario">
            Dejanos tu inquietud, propuesta o consulta para tu cuadra. Leemos cada mensaje
            directamente con el equipo de El Manantial.
          </p>

          {enviado ? (
            <div className="mt-8 rounded-2xl border border-neutro-borde bg-neutro-fondo p-8">
              <div className="flex items-center gap-3 text-base">
                <CheckCircle2 className="h-6 w-6 shrink-0 text-contraste" aria-hidden="true" />
                <h3 className="titulo-h3 font-serif font-bold">¡Gracias por escribirnos!</h3>
              </div>
              <p className="texto-cuerpo mt-4 text-neutro-secundario">
                Registramos tu mensaje en esta vista previa. Si querés una respuesta más rápida,
                también podés enviarlo ahora mismo por WhatsApp vecinal.
              </p>
              <div className="mt-6 flex flex-col gap-4 sm:flex-row">
                <a
                  href={urlWhatsAppConMensaje}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-contraste px-6 py-3 font-bold text-white transition-colors hover:bg-contraste-hover"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  <span>Enviar por WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setFormulario(VALORES_INICIALES);
                    setEnviado(false);
                  }}
                  className="rounded-full border border-neutro-borde px-6 py-3 font-semibold text-base transition-colors hover:bg-neutro-superficie"
                >
                  Escribir otro mensaje
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={manejarEnvio} noValidate className="mt-8 flex flex-col gap-4">
              <div>
                <label
                  htmlFor="campo-nombre"
                  className="texto-auxiliar block font-bold text-base"
                >
                  Nombre y apellido
                </label>
                <input
                  id="campo-nombre"
                  type="text"
                  aria-label="Nombre y apellido"
                  value={formulario.nombre}
                  onChange={(e) => actualizarCampo('nombre', e.target.value)}
                  placeholder="Ej. María González"
                  className="mt-2 w-full rounded-xl border border-neutro-borde bg-neutro-fondo px-4 py-3 text-neutro-texto placeholder:text-neutro-secundario/70 focus:border-contraste focus:outline-none"
                />
                {errores.nombre ? (
                  <p className="texto-auxiliar mt-1 font-semibold text-contraste">
                    {errores.nombre}
                  </p>
                ) : null}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="campo-barrio"
                    className="texto-auxiliar block font-bold text-base"
                  >
                    Barrio o zona
                  </label>
                  <input
                    id="campo-barrio"
                    type="text"
                    aria-label="Barrio o zona de El Manantial"
                    value={formulario.barrio}
                    onChange={(e) => actualizarCampo('barrio', e.target.value)}
                    placeholder="Ej. Barrio Centro"
                    className="mt-2 w-full rounded-xl border border-neutro-borde bg-neutro-fondo px-4 py-3 text-neutro-texto placeholder:text-neutro-secundario/70 focus:border-contraste focus:outline-none"
                  />
                  {errores.barrio ? (
                    <p className="texto-auxiliar mt-1 font-semibold text-contraste">
                      {errores.barrio}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="campo-whatsapp"
                    className="texto-auxiliar block font-bold text-base"
                  >
                    WhatsApp (opcional)
                  </label>
                  <input
                    id="campo-whatsapp"
                    type="tel"
                    aria-label="Número de WhatsApp opcional"
                    value={formulario.whatsapp}
                    onChange={(e) => actualizarCampo('whatsapp', e.target.value)}
                    placeholder="Ej. 381 555-0199"
                    className="mt-2 w-full rounded-xl border border-neutro-borde bg-neutro-fondo px-4 py-3 text-neutro-texto placeholder:text-neutro-secundario/70 focus:border-contraste focus:outline-none"
                  />
                  {errores.whatsapp ? (
                    <p className="texto-auxiliar mt-1 font-semibold text-contraste">
                      {errores.whatsapp}
                    </p>
                  ) : null}
                </div>
              </div>

              <div>
                <label
                  htmlFor="campo-mensaje"
                  className="texto-auxiliar block font-bold text-base"
                >
                  Tu propuesta o inquietud
                </label>
                <textarea
                  id="campo-mensaje"
                  rows={4}
                  aria-label="Contanos qué necesita tu zona"
                  value={formulario.mensaje}
                  onChange={(e) => actualizarCampo('mensaje', e.target.value)}
                  placeholder="Contanos qué necesita tu cuadra o cómo te gustaría sumarte..."
                  className="mt-2 w-full rounded-xl border border-neutro-borde bg-neutro-fondo px-4 py-3 text-neutro-texto placeholder:text-neutro-secundario/70 focus:border-contraste focus:outline-none"
                />
                {errores.mensaje ? (
                  <p className="texto-auxiliar mt-1 font-semibold text-contraste">
                    {errores.mensaje}
                  </p>
                ) : null}
              </div>

              <div className="mt-2">
                <button
                  type="submit"
                  className="w-full rounded-full bg-contraste px-8 py-4 font-bold text-white transition-colors hover:bg-contraste-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acento sm:w-auto"
                >
                  Enviar mensaje
                </button>
              </div>
            </form>
          )}
        </div>

        <aside className="rounded-3xl bg-contraste p-8 text-white shadow-lg lg:col-span-6 lg:p-12">
          <span className="texto-auxiliar inline-block rounded-full bg-acento-suave px-4 py-1 font-bold text-base">
            Participación gratuita · {DATOS_SORTEO.fecha}
          </span>
          <h3 className="titulo-h2 mt-4 font-festiva font-bold text-white">
            {DATOS_SORTEO.titulo}
          </h3>
          <p className="texto-cuerpo mt-4 text-white/95">
            1° Premio: Moto Corven Energy 110cc 0Km, bicicletas, pileta Pelopincho y monopatines
            para niños. Recordá presentar D.N.I. para retirar tu premio.
          </p>

          <div className="my-8 grid grid-cols-3 items-center gap-4">
            {moto ? (
              <div className="flex items-center justify-center">
                <Image
                  src={moto.rutaImagen}
                  alt={moto.titulo}
                  width={260}
                  height={180}
                  className="h-28 w-auto object-contain drop-shadow-md sm:h-36"
                />
              </div>
            ) : null}
            <div className="flex items-center justify-center">
              <Image
                src={DATOS_SORTEO.rutaPapaNoel}
                alt="Papá Noel navideño"
                width={200}
                height={240}
                className="h-28 w-auto object-contain drop-shadow-md sm:h-36"
              />
            </div>
            {bicicleta ? (
              <div className="flex items-center justify-center">
                <Image
                  src={bicicleta.rutaImagen}
                  alt={bicicleta.titulo}
                  width={240}
                  height={170}
                  className="h-24 w-auto object-contain drop-shadow-md sm:h-32"
                />
              </div>
            ) : null}
          </div>

          <Link
            href="/sorteo"
            className="inline-block w-full rounded-full bg-white px-8 py-4 text-center font-bold text-contraste transition-colors hover:bg-acento-suave sm:w-auto"
          >
            Ver página del sorteo
          </Link>
        </aside>
      </div>
    </section>
  );
}
