/**
 * Tipos de dominio en español para el sitio institucional y el sorteo.
 */

export interface EnlaceNavegacion {
  etiqueta: string;
  href: string;
  esDestacado?: boolean;
}

export interface AccesoPortada {
  id: string;
  etiqueta: string;
  titulo: string;
  descripcion: string;
  href: string;
  esDestacado?: boolean;
}

export interface ValorPersonal {
  id: string;
  titulo: string;
  descripcion: string;
}

export type EstadoObra = 'En relevamiento' | 'Proyecto prioritario' | 'Acción barrial';

export interface ObraPropuesta {
  id: string;
  categoria: string;
  titulo: string;
  resumen: string;
  barrioReferencia: string;
  estado: EstadoObra;
  rutaFoto: string | null;
  textoFotoPendiente: string;
}

export interface VideoMedio {
  id: string;
  tipo: string;
  titulo: string;
  descripcion: string;
  duracion: string;
  urlExterna: string;
  esPrincipal?: boolean;
}

export interface PremioSorteo {
  id: string;
  ordenEtiqueta: string;
  titulo: string;
  descripcion: string;
  rutaImagen: string;
  esPrincipal?: boolean;
}

export interface PasoSorteo {
  numero: number;
  titulo: string;
  descripcion: string;
}

export interface MensajeVecinalRequest {
  nombre: string;
  barrio: string;
  whatsapp: string;
  mensaje: string;
}
