import { z } from 'zod';

/**
 * Esquema de validación del formulario de contacto y escucha vecinal.
 */
export const mensajeVecinalSchema = z.object({
  nombre: z
    .string()
    .trim()
    .min(3, 'Ingresá tu nombre y apellido (al menos 3 caracteres).')
    .max(80, 'El nombre no puede superar los 80 caracteres.'),
  barrio: z
    .string()
    .trim()
    .min(2, 'Indicá tu barrio o zona de El Manantial.')
    .max(80, 'El nombre del barrio es demasiado largo.'),
  whatsapp: z
    .string()
    .trim()
    .max(25, 'Revisá el número de WhatsApp.')
    .refine(
      (valor) => valor === '' || /^[0-9+\s()-]{7,25}$/.test(valor),
      'Ingresá un número de WhatsApp válido o dejalo vacío.'
    ),
  mensaje: z
    .string()
    .trim()
    .min(10, 'Contanos brevemente tu inquietud o propuesta (mínimo 10 caracteres).')
    .max(600, 'El mensaje no puede superar los 600 caracteres.'),
});

export type MensajeVecinalForm = z.infer<typeof mensajeVecinalSchema>;
