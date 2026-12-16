import Link from "next/link"
import { GithubLogoIcon, HeartIcon } from "@phosphor-icons/react/dist/ssr"
import { Text } from "@/components/atoms/Text"
import { ENLACES_SITIO } from "@/lib/contenido-inicio"

const ENLACE_EXTERNO = "inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-text-main underline-offset-4 hover:underline"

export function SiteFooter() {
  return (
    <footer className="bg-panel-muted px-5 py-12 md:px-10 md:py-14">
      <div className="mx-auto grid max-w-[1120px] gap-7 md:grid-cols-2">
        <div>
          <Text as="p" variant="cardTitle">Curriculum Gratis</Text>
          <Text className="mt-2 max-w-lg text-[15px] leading-6">
            Edita, revisa ATS, guarda copias locales y descarga tu CV desde el navegador. Las funciones de correo e IA son opcionales y solo envían datos cuando las usas.
          </Text>
          <div className="mt-3 flex flex-wrap gap-x-6">
            <a href="https://github.com/BrunoAlpezdev/curriculum-gratis-release" target="_blank" rel="noopener noreferrer" className={ENLACE_EXTERNO}>
              <GithubLogoIcon size={18} weight="fill" />
              GitHub
            </a>
            <a href="https://ko-fi.com/brunoalpezdev" target="_blank" rel="noopener noreferrer" className={ENLACE_EXTERNO}>
              <HeartIcon size={18} weight="fill" className="text-action-primary" />
              Apoyar en Ko-fi
            </a>
          </div>
        </div>

        <nav aria-label="Enlaces del sitio" className="grid grid-cols-2 content-start gap-x-5">
          {ENLACES_SITIO.map((enlace) => (
            <Link
              key={enlace.href}
              href={enlace.href}
              className="flex min-h-12 items-center border-t border-border-subtle text-[15px] font-semibold text-text-main underline-offset-4 hover:underline"
            >
              {enlace.etiqueta}
            </Link>
          ))}
        </nav>

        <Text variant="caption" className="md:col-span-2">
          Los CV, avisos y empresas que aparecen son ejemplos inventados. Las fotografías fueron generadas con IA.
        </Text>
      </div>
    </footer>
  )
}
