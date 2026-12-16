import Link from "next/link"
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr"
import { Surface } from "@/components/atoms/Surface"
import { Text } from "@/components/atoms/Text"
import { GUIAS } from "@/lib/contenido-inicio"

export function Guias() {
  return (
    <section className="secc d-gu">
      <div className="ancho">
        <h2 className="t2">Si te quedó una duda, parte por aquí</h2>
        <ul>
          {GUIAS.map((g) => (
            <li key={g.href}>
              <Surface as={Link} href={g.href} variant="interactiveCard" className="relative block h-full p-5 pr-14 md:p-7 md:pr-16">
                <h3>{g.nombre}</h3>
                <Text className="mt-1.5 leading-snug">{g.texto}</Text>
                <ArrowRightIcon size={22} className="absolute right-5 top-6 md:right-7 md:top-8" />
              </Surface>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
