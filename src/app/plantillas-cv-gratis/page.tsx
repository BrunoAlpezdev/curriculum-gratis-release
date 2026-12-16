import Link from "next/link"
import { Migas } from "@/app/seo-pages"
import { buttonVariants } from "@/components/atoms/Button"
import { Surface } from "@/components/atoms/Surface"
import { Text } from "@/components/atoms/Text"
import { LlamadoFinal } from "@/components/molecules/LlamadoFinal"
import { PreguntasFrecuentes } from "@/components/molecules/PreguntasFrecuentes"
import { SiteFooter } from "@/components/molecules/SiteFooter"
import { SiteHeader } from "@/components/molecules/SiteHeader"
import { TemplateOptionCard } from "@/components/molecules/TemplateOptionCard"
import { JsonLd } from "@/components/seo/JsonLd"
import { PLANTILLAS } from "@/lib/constantes"
import { GUIAS, type Pregunta } from "@/lib/contenido-inicio"
import { createBreadcrumbJsonLd, createPageMetadata } from "@/lib/seo"

export const metadata = createPageMetadata({
  path: "/plantillas-cv-gratis",
  title: "Plantillas CV Gratis para Chile | PDF y ATS",
  description:
    "Elige plantillas CV gratis para Chile: clásica, moderna, colorida o minimalista. Personaliza colores, fuente y descarga tu currículum en PDF.",
})

const PREGUNTAS: Pregunta[] = [
  {
    pregunta: "¿Qué plantilla de CV conviene usar?",
    respuesta:
      "Para procesos tradicionales conviene una plantilla clásica o minimalista. Para perfiles creativos, comerciales o roles donde conviene destacar competencias, puedes usar una plantilla más visual.",
  },
  {
    pregunta: "¿Las plantillas son gratis?",
    respuesta: "Sí. Puedes usar las 7 plantillas de CV, personalizarlas y descargar el PDF sin pagar.",
  },
  {
    pregunta: "¿Puedo cambiar de plantilla después?",
    respuesta: "Sí. Puedes cambiar de plantilla y ver el resultado inmediatamente en la vista previa. Tus datos no se pierden.",
  },
  {
    pregunta: "¿Hay plantillas compatibles con ATS?",
    respuesta: "Sí. Las plantillas Harvard, Minimalista y ATS Visual están pensadas para mejor lectura en procesos ATS.",
  },
]

const BREADCRUMB_JSON_LD = createBreadcrumbJsonLd([
  { name: "Inicio", path: "/" },
  { name: "Plantillas CV gratis", path: "/plantillas-cv-gratis" },
])

export default function PlantillasCvGratisPage() {
  return (
    <>
      <JsonLd data={BREADCRUMB_JSON_LD} />
      <SiteHeader />
      <main id="contenido">
        <Surface as="section" variant="hero" className="px-5 pb-12 pt-8 md:px-10 md:pb-16 md:pt-12">
          <div className="mx-auto max-w-[1120px]">
            <Migas actual="Plantillas CV gratis" />
            <Text as="h1" variant="pageTitle" className="mt-4 max-w-4xl">
              Elige una plantilla según tu postulación.
            </Text>
            <Text variant="bodyLarge" className="mt-5 max-w-2xl">
              Son 7 y todas son gratis. Usa una plantilla CV ATS para portales laborales, o una visual cuando el CV le llega directo a una persona.
            </Text>
          </div>
        </Surface>

        <section aria-label="Plantillas de CV" className="mx-auto max-w-[1200px] px-5 py-12 md:px-10 md:py-20">
          <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {PLANTILLAS.map((plantilla, i) => (
              <li key={plantilla.valor}>
                <TemplateOptionCard
                  id={plantilla.valor}
                  nombre={plantilla.etiqueta}
                  descripcion={plantilla.descripcion}
                  ats={plantilla.ats}
                  prioridad={i === 0}
                />
              </li>
            ))}
            <li className="flex flex-col justify-center rounded-3xl bg-panel-muted p-7 lg:col-span-2">
              <Text as="h2" variant="panelTitle">¿No sabes cuál elegir?</Text>
              <Text className="mt-3 max-w-xl text-[17px]">
                Si postulas por portales masivos, parte con Harvard o ATS Visual. Si le mandas el CV directo a una persona, Barra a un lado o Barra superior ayudan a que te recuerden. La puedes cambiar después sin perder nada.
              </Text>
              <Link href="/editor" className={`${buttonVariants({ variant: "secondary", size: "lg" })} mt-6 sm:self-start`}>
                Empezar sin elegir
              </Link>
            </li>
          </ul>
        </section>

        <section className="mx-auto max-w-[1200px] px-5 pb-14 md:px-10 md:pb-20">
          <Text as="h2" variant="sectionTitle">Guías para cada caso</Text>
          <ul className="mt-6 grid gap-x-8 border-b border-border-subtle md:grid-cols-2">
            {GUIAS.filter((guia) => guia.href !== "/plantillas-cv-gratis").map((guia) => (
              <li key={guia.href} className="border-t border-border-subtle">
                <Link href={guia.href} className="group block py-5">
                  <Text as="h3" variant="cardTitle" className="underline-offset-4 group-hover:underline">{guia.nombre}</Text>
                  <Text className="mt-1">{guia.texto}</Text>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="mx-auto max-w-[1200px] px-5 pb-16 md:grid md:grid-cols-[1fr_1.7fr] md:gap-16 md:px-10 md:pb-28">
          <Text as="h2" variant="sectionTitle" className="mb-5">Preguntas frecuentes</Text>
          <PreguntasFrecuentes preguntas={PREGUNTAS} />
        </section>

        <LlamadoFinal titulo="Pruébala con tus datos." texto="Escribe una vez y mira tu CV en las 7 plantillas. Sin registro y gratis." />
      </main>
      <SiteFooter />
    </>
  )
}
