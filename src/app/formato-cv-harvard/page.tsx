import { SeoPage, type SeoPageContent } from "@/app/seo-pages"
import { createPageMetadata } from "@/lib/seo"

export const metadata = createPageMetadata({
  path: "/formato-cv-harvard",
  title: "Formato CV Harvard Gratis | Plantilla Sobria PDF",
  description:
    "Crea un CV con formato Harvard gratis. Usa una plantilla clásica, sobria y fácil de leer, ideal para postulaciones profesionales y ATS.",
})

const content: SeoPageContent = {
  path: "/formato-cv-harvard",
  eyebrow: "Formato Harvard CV",
  title: "Formato CV Harvard gratis para un currículum claro y profesional",
  description:
    "Un CV sobrio tipo Harvard: estructura limpia, lectura rápida y plantillas compatibles con ATS.",
  plantilla: "clasico",
  shortAnswer: {
    title: "¿Qué es un CV formato Harvard?",
    body: "Es un currículum sobrio, ordenado y centrado en lectura rápida. Prioriza experiencia, logros, educación y habilidades con poca decoración visual, por lo que funciona bien para postulaciones formales y procesos donde importa la compatibilidad ATS.",
  },
  primaryCta: { label: "Usar plantilla Harvard", href: "/editor?plantilla=clasico" },
  secondaryCta: { label: "Comparar plantillas ATS", href: "/plantillas-cv-gratis" },
  primaryKeyword: "formato harvard cv",
  relatedKeywords: [
    "cv harvard",
    "harvard cv",
    "cv formato harvard",
    "formato cv harvard",
    "plantilla cv harvard gratis",
  ],
  sections: [
    {
      title: "Qué caracteriza a un CV estilo Harvard",
      body: "Un CV tipo Harvard usa una estructura sobria, jerarquía clara, secciones ordenadas y poco ruido visual. El foco está en experiencia, logros, educación y habilidades relevantes.",
    },
    {
      title: "Cuándo conviene usar este formato",
      body: "Conviene para postulaciones corporativas, cargos administrativos, tecnología, finanzas, operaciones, minería, salud o cualquier proceso donde la claridad pese más que el diseño llamativo.",
    },
    {
      title: "Cómo hacerlo gratis",
      body: "Usa la plantilla Harvard si quieres una estructura Harvard directa, o Minimalista si prefieres una versión más ligera. Completa tus datos, revisa que el CV no se extienda innecesariamente y descarga el PDF final sin registro.",
    },
  ],
  faq: [
    {
      pregunta: "¿El formato Harvard sirve para ATS?",
      respuesta: "Sí. Al ser sobrio y ordenado, suele ser más fácil de leer para sistemas ATS que un CV excesivamente visual.",
    },
    {
      pregunta: "¿Tiene que ser de una sola página?",
      respuesta: "No siempre, pero para muchos perfiles junior o semi senior una página clara suele funcionar mejor que dos páginas con información repetida.",
    },
    {
      pregunta: "¿Puedo descargarlo en PDF?",
      respuesta: "Sí. Puedes crear el CV con formato sobrio y descargarlo como PDF listo para enviar.",
    },
    {
      pregunta: "¿Es lo mismo que una plantilla simple?",
      respuesta: "No exactamente. La clave no es solo que sea simple, sino que priorice estructura, jerarquía y lectura rápida.",
    },
  ],
}

export default function FormatoCvHarvardPage() {
  return <SeoPage content={content} />
}
