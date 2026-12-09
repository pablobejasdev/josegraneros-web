import type {
  AccesoPortada,
  EnlaceNavegacion,
  ObraPropuesta,
  PasoSorteo,
  PremioSorteo,
  ValorPersonal,
  VideoMedio,
} from '@/types/sitio';

/**
 * Contenido centralizado del sitio de Jose Graneros.
 * Para cargar fotos reales más adelante, agregá las imágenes en public/images/
 * y completá los campos rutaFoto en este archivo.
 */

export const IDENTIDAD = {
  nombre: 'Jose Graneros',
  cargo: 'Delegado Comunal 2027',
  localidad: 'El Manantial',
  lema: 'Nos une lo mismo',
  rutaLogo: '/images/logo-graneros.png',
} as const;

export const ENLACES_NAVEGACION: EnlaceNavegacion[] = [
  { etiqueta: 'Inicio', href: '/#inicio' },
  { etiqueta: 'Quién soy', href: '/#quien-soy' },
  { etiqueta: 'Medios', href: '/#medios' },
  { etiqueta: 'Obras y propuestas', href: '/#obras' },
  { etiqueta: 'Gran Sorteo', href: '/sorteo', esDestacado: true },
];

export const PORTADA_PRINCIPAL = {
  slogan: 'Nos une lo mismo',
  nombreDestacado: 'Jose Graneros',
  cargoYLocalidad: 'Delegado Comunal 2027 · El Manantial',
  rutaFondoPrincipal: '/images/fondo-el-manantial.jpg',
  rutaFotoPrincipal: '/images/jose-hero.png',
  textoFotoPrincipal: 'Jose Graneros — Delegado Comunal de El Manantial',
  detalleFotoPrincipal: 'Retrato oficial de Jose Graneros',
} as const;

export const ACCESOS_PORTADA: AccesoPortada[] = [
  {
    id: 'obras',
    etiqueta: 'Plan de Gestión',
    titulo: 'Obras y Propuestas',
    descripcion: 'Calles, desagües, luces LED y espacios verdes.',
    href: '/#obras',
  },
  {
    id: 'escucha',
    etiqueta: 'Canal Directo',
    titulo: 'Escuchamos tu Barrio',
    descripcion: 'Contanos qué necesita tu cuadra sin intermediarios.',
    href: '/#escucha',
  },
  {
    id: 'sorteo',
    etiqueta: '19 de Diciembre',
    titulo: 'Gran Sorteo Navideño',
    descripcion: 'Moto 0Km, pileta y bicicletas · Participación gratuita.',
    href: '/sorteo',
    esDestacado: true,
  },
];

export const QUIEN_SOY = {
  titulo: 'Quién soy',
  introduccion:
    'Me llamo Héctor José Graneros, tengo 40 años, soy abogado, esposo, papá e hijo. Y hoy, también soy candidato a comisionado comunal en El Manantial.',
  parrafos: [
    'Soy hijo de José Mario y de Mirta, quien por cuestiones de la vida terminó criándome sola durante casi toda mi infancia y adolescencia. Soy un chico de barrio. Me crié viendo a mi mamá trabajar día y noche para darme de comer y hacerme estudiar, sacrificándose para que yo creciera con dignidad.',
    'Y lo logró. Se esforzó tanto que pude ir a la universidad —pública, por supuesto—. A ella le debo mi título y mi camino profesional. De chico siempre soñé con salir adelante, con poder comprarle una vivienda digna y decirle algún día que ya no hacía falta que trabajara.',
    'Gracias a Dios, con mucho esfuerzo, me recibí y ejercí mi profesión desde muy joven. Hoy, mirando hacia atrás, puedo contar esa historia con alegría: lo logré, me fue bien en mi carrera y hace ya varios años pude decirle a mi mamá que dejara de preocuparse.',
    'Hace cuatro años conocí a Emilia, me enamoré, nos casamos, tenemos dos hermosos hijos y elegimos vivir en El Manantial.',
    'Desde que vivo acá, pude ver de cerca las falencias de nuestra comunidad, pero también el potencial inmenso que tiene. Por eso decidí que mi próximo objetivo es ser comisionado comunal: para hacer crecer a El Manantial y generar oportunidades reales para todos los pibes que hoy sueñan, como alguna vez lo hice yo, con un futuro mejor.',
    'Este soy yo: un abogado que nunca antes hizo política, pero que sí aprendió desde chico a trabajar honradamente y a salir adelante con el esfuerzo de todos los días.',
    'Así me presento ante ustedes. Quiero que cada vecino me conozca y me acompañe. Creamos un espacio abierto, de unión y de esperanza, con el único objetivo de construir un lugar mejor para vivir.',
    'Los invito a sumarse y a conocerme, porque a todos nos une lo mismo, y juntos podemos lograrlo.',
  ],
  rutaFoto: '/images/jose-cercano.png' as string | null,
  textoFoto: 'Foto cercana de Jose Graneros',
  detalleFoto: 'En diálogo con vecinos o en su estudio atendiendo consultas',
  valores: [
    {
      id: 'presencia',
      titulo: 'Presencia real en los barrios',
      descripcion: 'Gestión a puertas abiertas, sin intermediarios y con recorridas permanentes.',
    },
    {
      id: 'transparencia',
      titulo: 'Cuentas claras',
      descripcion: 'Publicación abierta de prioridades, obras ejecutadas y plazos de trabajo.',
    },
    {
      id: 'servicio',
      titulo: 'Vocación jurídica y social',
      descripcion: 'Acompañamiento vecinal frente a reclamos de servicios, clubes y familias.',
    },
  ] satisfies ValorPersonal[],
} as const;

export const OBRAS_Y_PROPUESTAS: ObraPropuesta[] = [
  {
    id: 'calles-desagues',
    categoria: 'Infraestructura vial',
    titulo: 'Recuperación de calles y desagües pluviales',
    resumen:
      'Plan por etapas de enripiado, bacheo y limpieza de canales para terminar con los anegamientos en días de lluvia.',
    barrioReferencia: 'Accesos principales y barrios internos',
    estado: 'Proyecto prioritario',
    rutaFoto: null,
    textoFotoPendiente: 'Foto de relevamiento en calles y desagües',
  },
  {
    id: 'alumbrado-led',
    categoria: 'Servicios y seguridad',
    titulo: 'Alumbrado público LED y corredores seguros',
    resumen:
      'Recambio progresivo a luminaria LED en paradas de colectivo, escuelas y plazas, con canal rápido de reportes vecinales.',
    barrioReferencia: 'Entornos escolares y avenidas',
    estado: 'En relevamiento',
    rutaFoto: null,
    textoFotoPendiente: 'Foto de recorrida nocturna y relevamiento de luminarias',
  },
  {
    id: 'espacios-deporte',
    categoria: 'Comunidad y juventud',
    titulo: 'Puesta en valor de plazas y apoyo a clubes',
    resumen:
      'Mantenimiento real de juegos, canchas y espacios verdes, junto con acompañamiento institucional para clubes barriales.',
    barrioReferencia: 'Plazas y centros deportivos de El Manantial',
    estado: 'Acción barrial',
    rutaFoto: null,
    textoFotoPendiente: 'Foto de actividades deportivas y encuentros con clubes',
  },
  {
    id: 'atencion-vecinal',
    categoria: 'Cercanía comunal',
    titulo: 'Mesa de escucha y orientación jurídica gratuita',
    resumen:
      'Puntos semanales en territorio para recibir reclamos barriales, orientar trámites y articular soluciones concretas.',
    barrioReferencia: 'Toda la jurisdicción de El Manantial',
    estado: 'Acción barrial',
    rutaFoto: null,
    textoFotoPendiente: 'Foto de mesa de atención y diálogo con familias',
  },
];

export const VIDEOS_Y_MEDIOS: VideoMedio[] = [
  {
    id: 'presentacion-principal',
    tipo: 'Video de presentación',
    titulo: 'Por qué quiero ser Delegado Comunal de El Manantial',
    descripcion:
      'Un mensaje directo a los vecinos sobre los ejes de trabajo y el futuro que proyectamos juntos.',
    duracion: '3 min',
    urlExterna: 'https://youtube.com',
    esPrincipal: true,
  },
  {
    id: 'entrevista-radial',
    tipo: 'Entrevista radial',
    titulo: 'Prioridades urgentes en calles, agua y seguridad vecinal',
    descripcion: 'Charla completa sobre el plan de acción para los primeros meses de gestión.',
    duracion: '12 min',
    urlExterna: 'https://youtube.com',
  },
  {
    id: 'encuentro-familias',
    tipo: 'Encuentro barrial',
    titulo: 'Diálogo abierto con familias, comerciantes y adultos mayores',
    descripcion: 'Resumen de propuestas recogidas durante las últimas reuniones semanales.',
    duracion: '4 min',
    urlExterna: 'https://youtube.com',
  },
  {
    id: 'guia-derechos',
    tipo: 'Derechos del vecino',
    titulo: 'Cómo reclamar de forma efectiva ante fallas en servicios públicos',
    descripcion: 'Orientación práctica y clara brindada por Jose Graneros.',
    duracion: '5 min',
    urlExterna: 'https://youtube.com',
  },
];

export const DATOS_SORTEO = {
  titulo: 'Gran Sorteo Navideño',
  fecha: '19 de Diciembre',
  lugar: 'Predio Tucu Meza, El Manantial',
  bajada:
    'Participación 100% gratuita organizada por Jose Graneros para celebrar juntos las fiestas con todas las familias de El Manantial.',
  rutaLogoSorteo: '/images/logo-sorteo-con-foto.png',
  aclaraciones: [
    'Solo para mayores de 16 años.',
    'Presentar D.N.I. y este talón para retirar el premio.',
    'La moto no se entrega en el acto (se entrega patentada).',
    'Las imágenes son de carácter ilustrativo.',
    'Organiza: Jose Graneros · Delegado Comunal 2027.',
    'Se reprogramará en caso de lluvia.',
    'Participación totalmente gratuita.',
  ],
  notaImagenes: 'Imágenes de carácter ilustrativo no contractuales.',
  rutaPapaNoel: '/images/papa-noel.png',
  premios: [
    {
      id: 'moto-corven',
      ordenEtiqueta: 'Premio Mayor · 0Km',
      titulo: 'Moto Corven Energy 110cc',
      descripcion: 'El premio mayor de la noche, cero kilómetros.',
      rutaImagen: '/images/moto-corven-110.png',
      esPrincipal: true,
    },
    {
      id: 'pileta-pelopincho',
      ordenEtiqueta: 'Verano en familia',
      titulo: 'Pileta Pelopincho',
      descripcion: 'Ideal para disfrutar el verano en casa con los chicos.',
      rutaImagen: '/images/pileta-pelopincho.png',
    },
    {
      id: 'bicicletas',
      ordenEtiqueta: 'Para todas las edades',
      titulo: 'Bicicletas',
      descripcion: 'Modelos modernos para grandes y chicos de nuestra comuna.',
      rutaImagen: '/images/bicicleta.png',
    },
  ] satisfies PremioSorteo[],
  premiosAdicionales: 'Además: Monopatines para niños',
  pasos: [
    {
      numero: 1,
      titulo: 'Retirá tu número gratuito',
      descripcion:
        'Podés retirar tus números para participar sin costo en los puntos habilitados, que estaremos informando y comunicando a través de nuestras redes oficiales.',
    },
    {
      numero: 2,
      titulo: 'Conservá tu talón',
      descripcion:
        'Guardá este talón, ya que deberás presentarlo junto con tu D.N.I. para retirar el premio en caso de salir sorteado.',
    },
    {
      numero: 3,
      titulo: 'Vení al Predio Tucu Meza el 19 de diciembre',
      descripcion:
        'Te esperamos en el Predio Tucu Meza, El Manantial, para disfrutar juntos del show y vivir la emoción del sorteo en vivo. Recordá que los premios se entregan de manera presencial.',
    },
  ] satisfies PasoSorteo[],
} as const;
