import Link from "next/link"
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr"
import { buttonVariants } from "@/components/atoms/Button"
import { BotonTema } from "@/components/molecules/BotonTema"
import { cn } from "@/components/ui/cn"
import { ENLACES_SITIO } from "@/lib/contenido-inicio"

/**
 * Encabezado del sitio. `sobreFoto` lo monta encima de la portada; BarraPulgar
 * cambia data-tono segun la seccion que queda detras.
 */
export function SiteHeader({ sobreFoto = false }: { sobreFoto?: boolean }) {
  return (
    <header
      id="cabecera"
      data-tono={sobreFoto ? "oscuro" : "claro"}
      className={cn(
        "sticky top-0 z-40 h-15 bg-app-bg/88 text-text-main backdrop-blur-md transition-colors duration-300 md:h-17",
        "data-[tono=oscuro]:bg-[oklch(24%_.05_265/.78)] data-[tono=oscuro]:text-[oklch(98%_.005_60)]",
        sobreFoto && "-mb-15 md:-mb-17",
      )}
    >
      <a
        href="#contenido"
        className="absolute left-3 top-2 -translate-y-20 rounded-xl bg-text-main px-4 py-3 text-app-bg focus-visible:translate-y-0"
      >
        Saltar al contenido
      </a>
      <div className="mx-auto flex h-full max-w-[1200px] items-center gap-1 pl-4 pr-1 min-[360px]:pl-5 min-[360px]:pr-2 md:px-10">
        <Link href="/" className="mr-auto flex min-h-11 items-center gap-2 min-[360px]:gap-2.5" aria-label="Curriculum Gratis, inicio">
          {/* eslint-disable-next-line @next/next/no-img-element -- SVG de marca */}
          <img src="/logo.svg" alt="" width={28} height={28} className="size-7 rounded-md" />
          <span className="whitespace-nowrap text-sm font-bold tracking-[-.02em] min-[360px]:text-base">Curriculum Gratis</span>
        </Link>

        <nav aria-label="Navegación principal" className="mr-3 hidden items-center lg:flex">
          {ENLACES_SITIO.map((enlace) => (
            <Link
              key={enlace.href}
              href={enlace.href}
              className="rounded-lg px-3 py-2.5 text-[15px] font-medium underline-offset-6 hover:underline"
            >
              {enlace.etiqueta}
            </Link>
          ))}
        </nav>
        <BotonTema className="hidden size-11 lg:inline-flex" />

        <Link href="/editor" className={cn(buttonVariants({ size: "sm" }), "cta-cabecera h-11 whitespace-nowrap px-3 text-[15px] min-[360px]:px-4")}>
          Crear CV
        </Link>

        <button
          type="button"
          popoverTarget="menu-sitio"
          aria-label="Abrir menú"
          className="grid size-12 cursor-pointer place-items-center rounded-xl lg:hidden"
        >
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <path className="linea-1 origin-[12px_12px] transition-transform duration-250 ease-suave" d="M4 8h16" />
            <path className="linea-2 origin-[12px_12px] transition-transform duration-250 ease-suave" d="M4 16h16" />
          </svg>
        </button>
      </div>

      <div
        id="menu-sitio"
        popover="auto"
        className="menu-sitio fixed inset-[66px_10px_auto] m-0 w-auto rounded-3xl bg-panel p-2 text-text-main shadow-2xl ring-1 ring-border-subtle"
      >
        {ENLACES_SITIO.map((enlace) => (
          <Link
            key={enlace.href}
            href={enlace.href}
            className="flex min-h-13 items-center justify-between rounded-xl px-3.5 text-lg font-semibold active:bg-panel-muted"
          >
            {enlace.etiqueta}
            <ArrowRightIcon size={18} className="text-text-muted" />
          </Link>
        ))}
        <BotonTema conTexto className="flex min-h-13 w-full justify-start gap-2.5 px-3.5 font-normal text-text-muted active:scale-100 active:bg-panel-muted" />
      </div>
    </header>
  )
}
