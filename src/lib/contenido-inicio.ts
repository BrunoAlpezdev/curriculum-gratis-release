/* Fuente unica del contenido de la portada. De aqui salen el HTML visible, el
   JSON-LD (FAQ y HowTo) y la version en Markdown para buscadores con IA. */

export interface Pregunta {
  pregunta: string
  respuesta: string
}

export const ENLACES_SITIO = [
  { href: "/crear-cv-gratis", etiqueta: "Crear CV gratis" },
  { href: "/plantillas-cv-gratis", etiqueta: "Plantillas" },
  { href: "/formato-cv-harvard", etiqueta: "Formato Harvard" },
  { href: "/cv-ats-gratis", etiqueta: "CV ATS" },
  { href: "/cv-chile", etiqueta: "CV Chile" },
]

export const PORTADA = {
  antetitulo: "Curriculum gratis para Chile",
  bajada:
    "Arma un currículum claro, revisa compatibilidad ATS, genera carta de presentación y descarga el PDF sin registro. IA y correo están disponibles solo si quieres usarlos.",
  confianza: ["Gratis", "Sin registro", "Descarga en PDF"],
}

export const PASOS = [
  {
    nombre: "Completa tus datos personales",
    texto: "Agrega nombre, cargo, contacto, ubicación, enlaces profesionales y perfil laboral.",
    imagen: "m-1",
    /* Cuanto se sube la captura para mostrar la parte que importa, en % del ancho. */
    corte: 97,
    minuto: 21 * 60 + 45,
  },
  {
    nombre: "Agrega experiencia y educación",
    texto: "Incluye tus trabajos, estudios, cursos, proyectos, habilidades, idiomas y referencias.",
    imagen: "m-3",
    corte: 99,
    minuto: 22 * 60 + 5,
  },
  {
    nombre: "Elige una plantilla de CV",
    texto: "Selecciona una plantilla clásica, moderna, colorida o minimalista, con colores y fuente personalizables.",
    imagen: "m-0",
    corte: 99,
    minuto: 22 * 60 + 20,
  },
  {
    nombre: "Descarga tu CV en PDF",
    texto: "Revisa la vista previa y descarga tu curriculum vitae en PDF listo para postular.",
    imagen: "m-cv",
    corte: 16.5,
    minuto: 22 * 60 + 35,
  },
]

export const INCLUYE = [
  { nombre: "Carta de presentación", texto: "Con los mismos datos de tu CV y lista en PDF." },
  { nombre: "Revisión ATS y checklist", texto: "Compara tu CV con el aviso y te dice qué le falta." },
  { nombre: "Copias locales", texto: "Guarda una versión por postulación y vuelve cuando quieras." },
  { nombre: "Versión en texto", texto: "TXT o Markdown para pegar en los formularios de los portales." },
  { nombre: "IA opcional", texto: "Mejora tu perfil o redacta la carta. Tú revisas antes de aplicar." },
  { nombre: "Envío por correo", texto: "Manda el PDF a una casilla sin salir del editor." },
]

export const GUIAS = [
  {
    href: "/crear-cv-gratis",
    nombre: "Crear curriculum vitae gratis",
    texto: "Completa tus datos y descarga un curriculum vitae en PDF sin registro.",
  },
  {
    href: "/plantillas-cv-gratis",
    nombre: "Plantillas CV gratis",
    texto: "Elige una plantilla simple, moderna, Harvard o compatible con ATS.",
  },
  {
    href: "/formato-cv-harvard",
    nombre: "Formato CV Harvard",
    texto: "Usa un currículum sobrio, claro y fácil de leer para procesos exigentes.",
  },
  {
    href: "/cv-ats-gratis",
    nombre: "CV ATS gratis",
    texto: "Revisa palabras clave y usa una plantilla compatible con portales laborales.",
  },
  {
    href: "/cv-chile",
    nombre: "CV Chile 2026",
    texto: "Arma un currículum pensado para trabajos y postulaciones en Chile.",
  },
]

export const PREGUNTAS: Pregunta[] = [
  {
    pregunta: "¿Cómo hacer un curriculum vitae gratis en Chile?",
    respuesta:
      "Entra al editor, completa tus datos, agrega experiencia y educación, elige una de las 7 plantillas y descarga el PDF. No pide registro, no tiene marca de agua y funciona desde el celular.",
  },
  {
    pregunta: "¿Es realmente gratis crear un currículum?",
    respuesta:
      "Sí, 100% gratis. No pedimos registro, no hay pagos ocultos, no hay marcas de agua. Creas tu CV y lo descargas en PDF sin costo.",
  },
  {
    pregunta: "¿Necesito crear una cuenta?",
    respuesta:
      "No. Tus datos se guardan automáticamente en tu navegador para editar y descargar. Solo se envían al servidor si usas funciones opcionales como correo o IA.",
  },
  {
    pregunta: "¿Puedo descargar mi currículum en PDF?",
    respuesta:
      "Sí. Toca Descargar PDF y se descarga automáticamente. El PDF es de alta calidad, listo para enviar a empleadores.",
  },
  {
    pregunta: "¿Qué plantillas de currículum tienen disponibles?",
    respuesta:
      "Tenemos 7 plantillas. Harvard, Minimalista y ATS Visual son sobrias y legibles por sistemas ATS. Barra a un lado, Barra superior, Ejecutivo y Compacto son más visuales. Todas se personalizan con 7 colores.",
  },
  {
    pregunta: "¿Sirve para crear un CV en Chile en 2026?",
    respuesta:
      "Sí. La herramienta está pensada para crear un curriculum vitae claro, profesional y actualizado para postulaciones laborales en Chile durante 2026.",
  },
  {
    pregunta: "¿Tiene formato Harvard y CV ATS?",
    respuesta:
      "Sí. Puedes usar plantillas sobrias como Harvard y Minimalista, ideales para un currículum tipo Harvard o compatible con sistemas ATS.",
  },
]

/* Aviso y CV de muestra, inventados. El porcentaje lo calcula el mismo algoritmo del editor. */
export const AVISO_EJEMPLO = {
  cargo: "Técnica en enfermería",
  texto:
    "Técnica en enfermería para cuidados intermedios. Toma de muestras, signos vitales, curaciones y registro clínico. RCP. También ventilación mecánica y turnos de noche.",
  textoCv:
    "Técnica en enfermería con 5 años de experiencia. Cuidados de pacientes en unidad de cuidados intermedios, con registro clínico al día. Toma de muestras, signos vitales, curaciones, esterilización, administración de medicamentos, entregas de turno y RCP.",
}
