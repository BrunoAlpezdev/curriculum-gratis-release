import Link from "next/link"
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr"
import { buttonVariants } from "@/components/atoms/Button"
import { Surface } from "@/components/atoms/Surface"
import { Text } from "@/components/atoms/Text"
import { SiteFooter } from "@/components/molecules/SiteFooter"
import { SiteHeader } from "@/components/molecules/SiteHeader"
import { GUIAS } from "@/lib/contenido-inicio"

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="contenido">
        <Surface as="section" variant="hero" className="px-5 py-14 md:px-10 md:py-24">
          <div className="mx-auto max-w-[1120px]">
            <Text variant="eyebrow">Error 404</Text>
            <Text as="h1" variant="pageTitle" className="mt-3 max-w-3xl">Esta página no existe</Text>
            <Text variant="bodyLarge" className="mt-5 max-w-xl">
              El enlace puede estar roto o la página se movió. Tu CV sigue guardado en este navegador.
            </Text>
            <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
              <Link href="/editor" className={buttonVariants({ size: "lg" })}>
                Ir al editor
                <ArrowRightIcon size={20} weight="bold" />
              </Link>
              <Link href="/" className={buttonVariants({ variant: "secondary", size: "lg" })}>Volver al inicio</Link>
            </div>
          </div>
        </Surface>
        <section className="mx-auto max-w-[1200px] px-5 py-12 md:px-10 md:py-20">
          <Text as="h2" variant="panelTitle">Quizás buscabas</Text>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {GUIAS.map((guia) => (
              <li key={guia.href}>
                <Surface as={Link} href={guia.href} variant="interactiveCard" className="block h-full p-5">
                  <Text as="h3" variant="cardTitle">{guia.nombre}</Text>
                  <Text className="mt-1 leading-snug">{guia.texto}</Text>
                </Surface>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
