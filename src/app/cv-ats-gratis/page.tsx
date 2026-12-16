import { SeoPage, type SeoPageContent } from "@/app/seo-pages"
import { createPageMetadata } from "@/lib/seo"

export const metadata = createPageMetadata({
  path: "/cv-ats-gratis",
  title: "CV ATS Gratis para Chile | Plantilla PDF Compatible",
  description:
    "Crea un CV ATS gratis para Chile. Usa una plantilla clara, revisa palabras clave contra una oferta laboral y descarga tu currículum en PDF.",
})

const content: SeoPageContent = {
  path: "/cv-ats-gratis",
  eyebrow: "CV ATS gratis",
  title: "CV ATS gratis: currículum claro para portales laborales",
  description:
    "Guía práctica para crear un currículum compatible con ATS, ordenar secciones, usar palabras clave de la oferta y descargar un PDF listo para postular.",
  plantilla: "ats-visual",
  shortAnswer: {
    title: "¿Cómo hacer un CV ATS gratis?",
    body: "Usa una plantilla sobria, escribe cargos y habilidades con las mismas palabras que aparecen en la oferta, agrega logros concretos y evita exceso de columnas, íconos o elementos decorativos. En Curriculum Gratis puedes revisar coincidencia ATS localmente y descargar el CV en PDF sin registro.",
  },
  primaryCta: { label: "Crear CV ATS gratis", href: "/editor?plantilla=clasico" },
  secondaryCta: { label: "Comparar plantillas", href: "/plantillas-cv-gratis" },
  primaryKeyword: "cv ats gratis",
  relatedKeywords: [
    "curriculum ats",
    "cv compatible con ats",
    "plantilla cv ats gratis",
    "cv para portales laborales",
    "hacer cv ats online",
  ],
  sections: [
    {
      title: "Qué significa que un CV sea ATS",
      body: "ATS significa Applicant Tracking System: sistemas que muchas empresas y portales usan para ordenar postulaciones. Un CV ATS prioriza texto claro, secciones reconocibles y palabras clave relacionadas con el cargo.",
    },
    {
      title: "Cómo mejorar la coincidencia con una oferta",
      body: "Lee el aviso laboral y replica términos importantes de forma natural: herramientas, seniority, funciones, industria, metodologías y habilidades técnicas. No rellenes palabras sueltas; integra esos términos en experiencia, perfil y habilidades.",
    },
    {
      title: "Plantillas recomendadas para ATS",
      body: "Las plantillas Harvard, Minimalista y ATS Visual son las mejores para procesos automatizados porque reducen ruido visual y priorizan texto nativo. Las plantillas más visuales pueden servir cuando envías el CV directo a una persona.",
    },
  ],
  faq: [
    {
      pregunta: "¿Un CV ATS tiene que ser feo?",
      respuesta: "No. Debe ser claro y ordenado. Puede verse profesional sin abusar de elementos visuales que dificulten la lectura automatizada.",
    },
    {
      pregunta: "¿Puedo analizar mi CV contra una oferta laboral?",
      respuesta: "Sí. El editor incluye un análisis ATS local que compara palabras clave de la oferta con tu CV sin enviar esos datos al servidor.",
    },
    {
      pregunta: "¿Qué plantilla conviene para ATS?",
      respuesta: "Para ATS conviene partir con Harvard, Minimalista o ATS Visual, porque son sobrias y fáciles de leer.",
    },
    {
      pregunta: "¿El PDF mantiene texto seleccionable?",
      respuesta: "Si usas plantillas ATS como Harvard, Minimalista o ATS Visual, la descarga prioriza texto nativo en el PDF para mejorar lectura y selección.",
    },
  ],
}

export default function CvAtsGratisPage() {
  return <SeoPage content={content} />
}
