import Link from "next/link"
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr"
import { buttonVariants } from "@/components/atoms/Button"
import { cn } from "@/components/ui/cn"

interface LlamadoFinalProps {
  titulo: string
  texto: string
  href?: string
  etiqueta?: string
}

/** Cierre de las paginas interiores: la noche de la portada, con un solo boton. */
export function LlamadoFinal({ titulo, texto, href = "/editor", etiqueta = "Crear mi CV gratis" }: LlamadoFinalProps) {
  return (
    <section className="bg-[oklch(17.5%_.035_264)] px-5 py-16 text-[oklch(96%_.012_80)] md:px-10 md:py-24">
      <div className="mx-auto grid max-w-[1120px] gap-6 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <h2 className="max-w-2xl font-display text-[clamp(1.9rem,8vw,2.5rem)] font-bold leading-[1.04] tracking-[-.03em] text-balance md:text-5xl">
            {titulo}
          </h2>
          <p className="mt-3 max-w-xl text-[17px] leading-7 text-[oklch(82%_.022_262)]">{texto}</p>
        </div>
        <Link href={href} className={cn(buttonVariants({ size: "lg" }), "w-full md:w-auto")}>
          {etiqueta}
          <ArrowRightIcon size={20} weight="bold" />
        </Link>
      </div>
    </section>
  )
}
