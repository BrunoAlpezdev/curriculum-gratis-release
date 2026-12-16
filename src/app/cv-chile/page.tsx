import { SeoPage, type SeoPageContent } from "@/app/seo-pages"
import { createPageMetadata } from "@/lib/seo"

export const metadata = createPageMetadata({
  path: "/cv-chile",
  title: "CV Chile 2026 | Curriculum Vitae Gratis en PDF",
  description:
    "Crea un CV para Chile en 2026. Curriculum vitae profesional, plantillas gratis, opciones ATS y descarga en PDF sin registro.",
})

const content: SeoPageContent = {
  path: "/cv-chile",
  eyebrow: "CV Chile 2026",
  title: "CV Chile 2026: crea tu curriculum vitae gratis",
  description:
    "Guía práctica para armar un curriculum vitae pensado para procesos laborales en Chile, con secciones relevantes, claridad y descarga PDF.",
  plantilla: "ejecutivo",
  shortAnswer: {
    title: "¿Qué debe tener un CV para Chile en 2026?",
    body: "Debe incluir datos de contacto, perfil profesional, experiencia con logros, educación, habilidades relevantes, cursos, idiomas y enlaces profesionales cuando aporten. Para postular en Chile conviene usar lenguaje claro, palabras clave del aviso y un formato fácil de leer en PDF.",
  },
  primaryCta: { label: "Crear CV para Chile", href: "/editor" },
  secondaryCta: { label: "Ver plantillas recomendadas", href: "/plantillas-cv-gratis" },
  primaryKeyword: "cv chile",
  relatedKeywords: [
    "cv 2026",
    "curriculum vitae chile",
    "curriculum 2026",
    "curriculum vitae 2026",
    "cv gratis",
  ],
  sections: [
    {
      title: "Qué debe incluir un CV en Chile",
      body: "Un buen CV debe mostrar datos de contacto, perfil profesional, experiencia laboral, educación, habilidades, cursos, idiomas y logros concretos. No basta con listar tareas: hay que mostrar impacto.",
    },
    {
      title: "CV actualizado para 2026",
      body: "Las postulaciones actuales valoran claridad, palabras clave del cargo, logros medibles y formatos fáciles de leer. Por eso la herramienta combina plantillas visuales con opciones más sobrias para ATS.",
    },
    {
      title: "Crear y descargar sin cuenta",
      body: "Puedes completar tu currículum desde el navegador, guardar tus datos localmente y descargar el PDF sin registrarte. Esta página orienta el contenido para Chile; el editor es el mismo y mantiene las funciones opcionales de correo e IA solo cuando las activas.",
    },
  ],
  faq: [
    {
      pregunta: "¿Este creador sirve para trabajos en Chile?",
      respuesta: "Sí. El contenido, las secciones y el enfoque están pensados para postulaciones laborales en Chile.",
    },
    {
      pregunta: "¿Conviene poner pretensiones de renta?",
      respuesta: "Depende de la postulación. La herramienta incluye el campo para que puedas usarlo cuando el aviso lo pida.",
    },
    {
      pregunta: "¿Puedo hacer un CV ATS?",
      respuesta: "Sí. Usa una plantilla sobria, escribe cargos y habilidades relevantes, y evita exceso de elementos decorativos.",
    },
    {
      pregunta: "¿El CV se descarga en PDF?",
      respuesta: "Sí. Puedes descargar tu curriculum vitae en PDF al terminar la edición.",
    },
  ],
}

export default function CvChilePage() {
  return <SeoPage content={content} />
}
