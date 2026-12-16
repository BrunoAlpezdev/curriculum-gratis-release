import Link from "next/link"
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr"
import { buttonVariants } from "@/components/atoms/Button"
import { Surface } from "@/components/atoms/Surface"
import { Text } from "@/components/atoms/Text"
import { Hoja } from "@/components/home/Hoja"
import { LlamadoFinal } from "@/components/molecules/LlamadoFinal"
import { PreguntasFrecuentes } from "@/components/molecules/PreguntasFrecuentes"
import { SiteFooter } from "@/components/molecules/SiteFooter"
import { SiteHeader } from "@/components/molecules/SiteHeader"
import { JsonLd } from "@/components/seo/JsonLd"
import { GUIAS, type Pregunta } from "@/lib/contenido-inicio"
import { ORGANIZATION, absoluteUrl, createBreadcrumbJsonLd } from "@/lib/seo"
import type { PlantillaId } from "@/types"

export interface SeoPageContent {
  path: string
  eyebrow: string
  title: string
  description: string
  /** Plantilla que se muestra como hoja junto al titulo. */
  plantilla: PlantillaId
  shortAnswer: {
    title: string
    body: string
  }
  primaryCta: {
    label: string
    href: string
  }
  secondaryCta: {
    label: string
    href: string
  }
  primaryKeyword: string
  relatedKeywords: string[]
  sections: Array<{
    title: string
    body: string
  }>
  faq: Pregunta[]
}

interface SeoPageProps {
  content: SeoPageContent
}

export function SeoPage({ content }: SeoPageProps) {
  const webPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: content.title,
    description: content.description,
    url: absoluteUrl(content.path),
    inLanguage: "es-CL",
    isPartOf: {
      "@type": "WebSite",
      name: "Curriculum Gratis",
      url: absoluteUrl(),
    },
    publisher: ORGANIZATION,
    about: [content.primaryKeyword, ...content.relatedKeywords].map((keyword) => ({
      "@type": "Thing",
      name: keyword,
    })),
    mainEntity: {
      "@type": "Question",
      name: content.shortAnswer.title,
      acceptedAnswer: {
        "@type": "Answer",
        text: content.shortAnswer.body,
      },
    },
  }

  const breadcrumbJsonLd = createBreadcrumbJsonLd([
    { name: "Inicio", path: "/" },
    { name: content.eyebrow, path: content.path },
  ])

  return (
    <>
      <JsonLd data={webPageJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      <SiteHeader />

      <main id="contenido">
        <Surface as="section" variant="hero" className="overflow-clip px-5 pt-8 md:px-10 md:pt-12">
          <div className="mx-auto grid max-w-[1120px] gap-x-16 md:grid-cols-[1.35fr_1fr]">
            <div className="md:pb-20">
              <Migas actual={content.eyebrow} />
              <Text as="h1" variant="pageTitle" className="mt-4">
                {content.title}
              </Text>
              <Text variant="bodyLarge" className="mt-5 max-w-2xl">
                {content.description}
              </Text>
              <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
                <Link href={content.primaryCta.href} className={buttonVariants({ size: "lg" })}>
                  {content.primaryCta.label}
                  <ArrowRightIcon size={20} weight="bold" />
                </Link>
                <Link href={content.secondaryCta.href} className={buttonVariants({ variant: "secondary", size: "lg" })}>
                  {content.secondaryCta.label}
                </Link>
              </div>
            </div>
            <div aria-hidden="true" className="relative mt-9 h-56 md:mt-0 md:h-auto">
              <Hoja
                nombre={`enfermeria-${content.plantilla}`}
                prioridad
                sizes="(min-width: 768px) 400px, 72vw"
                className="absolute inset-x-0 top-0 mx-auto aspect-[900/1273] w-[min(72vw,320px)] rotate-2 md:top-4 md:w-full md:max-w-[400px]"
              />
            </div>
          </div>
        </Surface>

        <div className="mx-auto grid max-w-[1200px] gap-12 px-5 py-14 md:grid-cols-[1fr_300px] md:gap-20 md:px-10 md:py-24">
          <div className="max-w-2xl">
            <Surface as="section" variant="notice" className="rounded-3xl p-6 md:p-8">
              <Text as="h2" variant="panelTitle">{content.shortAnswer.title}</Text>
              <Text className="mt-3 text-[17px] leading-7 text-text-main">{content.shortAnswer.body}</Text>
            </Surface>
            {content.sections.map((section) => (
              <section key={section.title} className="mt-10 md:mt-12">
                <Text as="h2" variant="panelTitle" className="md:text-3xl">{section.title}</Text>
                <Text className="mt-3 text-[17px] leading-8">{section.body}</Text>
              </section>
            ))}
            <Text variant="small" className="mt-10 leading-6">
              También se busca como: {content.relatedKeywords.join(", ")}.
            </Text>
          </div>

          <aside className="md:sticky md:top-24 md:self-start">
            <Text as="h2" variant="cardTitle">Otras guías</Text>
            <ul className="mt-3 border-b border-border-subtle">
              {GUIAS.filter((guia) => guia.href !== content.path).map((guia) => (
                <li key={guia.href} className="border-t border-border-subtle">
                  <Link href={guia.href} className="flex min-h-13 items-center justify-between gap-3 font-semibold underline-offset-4 hover:underline">
                    {guia.nombre}
                    <ArrowRightIcon size={18} className="shrink-0 text-text-muted" />
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>

        <section className="mx-auto max-w-[1200px] px-5 pb-16 md:grid md:grid-cols-[1fr_1.7fr] md:gap-16 md:px-10 md:pb-28">
          <Text as="h2" variant="sectionTitle" className="mb-5">Preguntas frecuentes</Text>
          <PreguntasFrecuentes preguntas={content.faq} />
        </section>

        <LlamadoFinal
          titulo="Tu CV puede quedar listo esta noche."
          texto="Sin registro, sin marca de agua y desde el celular."
          href={content.primaryCta.href}
          etiqueta={content.primaryCta.label}
        />
      </main>
      <SiteFooter />
    </>
  )
}

export function Migas({ actual }: { actual: string }) {
  return (
    <nav aria-label="Ruta" className="flex items-center gap-2 text-[15px] text-text-muted">
      <Link href="/" className="-my-2.5 inline-flex min-h-11 items-center underline underline-offset-4">Inicio</Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page" className="font-semibold text-text-main">{actual}</span>
    </nav>
  )
}
