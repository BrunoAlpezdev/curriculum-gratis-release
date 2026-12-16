import { SeoPage, type SeoPageContent } from "@/app/seo-pages"
import { createPageMetadata } from "@/lib/seo"

export const metadata = createPageMetadata({
  path: "/crear-cv-gratis",
  title: "Crear CV Gratis Online en Chile | PDF sin Registro",
  description:
    "Crea tu CV gratis online en Chile. Completa tus datos, elige una plantilla profesional y descarga tu curriculum vitae en PDF sin registro.",
})

const content: SeoPageContent = {
  path: "/crear-cv-gratis",
  eyebrow: "Crear CV gratis",
  title: "Crear CV gratis online en Chile y descargarlo en PDF",
  description:
    "Completa tus datos, revisa el CV y descárgalo en PDF. Ideal si ya quieres empezar, sin comparar formatos primero.",
  plantilla: "moderno",
  shortAnswer: {
    title: "¿Cómo crear un CV gratis online?",
    body: "Entra al editor, completa tus datos, elige una plantilla profesional, revisa la vista previa y descarga el currículum en PDF. No necesitas cuenta; la información queda guardada en tu navegador salvo que actives funciones opcionales como IA o correo.",
  },
  primaryCta: { label: "Crear mi CV ahora", href: "/editor" },
  secondaryCta: { label: "Ver plantillas primero", href: "/plantillas-cv-gratis" },
  primaryKeyword: "crear cv gratis",
  relatedKeywords: [
    "crear cv",
    "hacer cv gratis",
    "crear curriculum gratis",
    "crear cv online gratis",
    "creador de cv gratis",
  ],
  sections: [
    {
      title: "Cómo crear un CV gratis en minutos",
      body: "Entra directo al editor y completa datos personales, perfil profesional, experiencia, educación, habilidades e idiomas; mientras escribes, la vista previa muestra el resultado antes de descargar.",
    },
    {
      title: "Sin registro y con datos privados",
      body: "No necesitas crear una cuenta para editar y descargar. La información queda guardada en tu navegador; solo se envía al servidor si usas funciones opcionales como correo o IA.",
    },
    {
      title: "Descarga tu currículum en PDF",
      body: "Cuando el CV esté listo, descárgalo como PDF para enviarlo a empresas, subirlo a portales de empleo o adjuntarlo en postulaciones laborales. Si quieres elegir diseño antes, usa la página de plantillas.",
    },
  ],
  faq: [
    {
      pregunta: "¿Crear el CV es realmente gratis?",
      respuesta: "Sí. Puedes completar, personalizar y descargar tu CV en PDF sin pagar y sin marcas de agua.",
    },
    {
      pregunta: "¿Necesito instalar algo?",
      respuesta: "No. El creador de CV funciona online desde el navegador, tanto en computador como en celular.",
    },
    {
      pregunta: "¿Puedo editar mi CV después?",
      respuesta: "Sí. Tus datos quedan guardados localmente en tu navegador para que puedas volver y modificar el currículum.",
    },
    {
      pregunta: "¿Sirve para postulaciones en Chile?",
      respuesta: "Sí. El formato está pensado para crear un CV claro, profesional y fácil de leer para procesos laborales en Chile.",
    },
  ],
}

export default function CrearCvGratisPage() {
  return <SeoPage content={content} />
}
