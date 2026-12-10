/**
 * Contenido de la landing en un solo lugar.
 * Para cambiar textos, contactos o cifras, edita este archivo.
 */

export const contacto = {
  whatsapp: 'https://wa.me/56926134243',
  telefono: '+56 9 2613 4243',
  direccion: 'Los Avellanos 347, Valdivia',
  instagram: 'https://www.instagram.com/ingenia.valdivia/',
  ingenia: 'https://app.preuingenia.cl/',
} as const;

export const seo = {
  titulo: 'Ingenia · Preuniversitario en Valdivia',
  descripcion:
    'Preuniversitario de Matemática, Física y Lenguaje en Valdivia, en grupos reducidos. Cada ensayo termina en un perfil de error: qué estás haciendo mal y cómo corregirlo.',
} as const;

export const nav = [
  { href: '#metodo', label: 'Método' },
  { href: '#resultados', label: 'Resultados' },
  { href: '#equipo', label: 'Equipo' },
] as const;

/** Hoja de respuestas de ejemplo (PAES M1: alternativas A–D). `ok: false` = error encerrado. */
export const hojaRespuestas = {
  desde: 14,
  alternativas: ['A', 'B', 'C', 'D'] as const,
  marcas: [
    { elegida: 'B', ok: true },
    { elegida: 'D', ok: true },
    { elegida: 'A', ok: false },
    { elegida: 'C', ok: true },
    { elegida: 'D', ok: false },
    { elegida: 'B', ok: true },
    { elegida: 'A', ok: false },
    { elegida: 'C', ok: true },
  ],
  notas: [
    'Álgebra y funciones: aquí se van tus puntos',
    'Te falta modelar, no calcular',
    'Mañana: despeje, 12 ejercicios',
  ],
} as const;

export const correcciones = [
  { antes: 'Clases para todo el curso', ahora: 'Clases con diagnóstico previo' },
  { antes: 'Ensayo con puntaje y ranking', ahora: 'Ensayo con perfil de error por alumno' },
  { antes: 'Material genérico', ahora: 'Material específico para tu perfil' },
  {
    antes: 'Avanzas si te aplicas tú solo',
    ahora: 'Plan recalibrado mes a mes, en grupos reducidos',
  },
] as const;

export const ciclo = [
  'Rindes un ensayo PAES supervisado.',
  'Recibes tu diagnóstico: tu perfil de error.',
  'Te armamos un plan de cuatro semanas.',
  'Estudias con foco en lo que falla.',
  'Vuelves a ensayar y recalibramos.',
] as const;

/**
 * Puntajes destacados. Las fotos y los nombres reales se publican solo con
 * autorización escrita del alumno (y de su apoderado si es menor de edad).
 * Mientras tanto se muestran espacios de ejemplo.
 */
export const puntajesNacionales = [
  { puntaje: 1000, nombre: 'Nombre Apellido', detalle: 'Admisión 2027, PAES de invierno' },
  { puntaje: 1000, nombre: 'Nombre Apellido', detalle: 'Hoy estudia en la FACH' },
  { puntaje: 1000, nombre: 'Nombre Apellido', detalle: 'Puntaje nacional M1' },
  { puntaje: 1000, nombre: 'Nombre Apellido', detalle: 'Puntaje nacional M1' },
  { puntaje: 1000, nombre: 'Nombre Apellido', detalle: 'Puntaje nacional M1' },
] as const;

export const otrosPuntajes = [
  { puntaje: 986, nombre: 'Nombre Apellido' },
  { puntaje: 955, nombre: 'Nombre Apellido' },
] as const;

export const testimonios = {
  destacado: {
    cita: 'Aprendí a planificar mis horas, a ordenar mi día.',
    nombre: 'Nombre Apellido',
    contexto:
      'ex alumno del Colegio Alemán de Valdivia. Hoy entra a la Universidad Técnica de Múnich.',
  },
  breves: [
    {
      nombre: 'Nombre Apellido',
      texto:
        'no partió siendo el mejor del curso. Dejó de estudiar al azar y entró a la FACH con puntaje nacional.',
    },
    {
      nombre: 'Nombre Apellido',
      texto: 'valoró los grupos reducidos: cada duda se trabajaba y cada error se corregía.',
    },
  ],
} as const;

export const equipo = {
  director: {
    nombre: 'Edgard Núñez',
    rol: 'Director pedagógico y profesor principal. Más de dos décadas enseñando Matemática y Física: la metodología Ingenia es la versión sistematizada de su enseñanza.',
    cita: 'Encontré la M2 abordable con las mismas estrategias que enseño clase a clase.',
    contextoCita:
      'Edgard rindió la PAES M2 para la Admisión 2027, para comprobar el método en terreno.',
  },
  resto: [
    {
      nombre: 'Claudio',
      rol: 'Profesor de Lenguaje. Responsable del módulo de Comprensión Lectora en la preparación PAES.',
    },
    {
      nombre: 'Cristián',
      rol: 'Clases particulares, para alumnos que necesitan un trabajo más cercano que el formato grupal.',
    },
    {
      nombre: 'Gabriel Matamala',
      rol: 'Encargado comercial y de sistemas. Coordinación general, atención comercial y arquitectura del sistema digital. Punto de contacto para apoderados y colegios.',
    },
  ],
} as const;
