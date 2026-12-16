import Link from "next/link"
import { ArrowRightIcon, CheckIcon } from "@phosphor-icons/react/dist/ssr"
import { buttonVariants } from "@/components/atoms/Button"
import { Foto } from "@/components/home/Foto"
import { Hoja } from "@/components/home/Hoja"
import { PORTADA } from "@/lib/contenido-inicio"

export function Portada() {
  return (
    <section className="n-hero" data-nav="oscuro">
      <Foto nombre="norte" prioridad className="dia" />
      <Foto nombre="norte-noche" className="noche" />
      <div className="ancho n-copy">
        <p className="n-eye">{PORTADA.antetitulo}</p>
        <h1 className="t1">Tu postulación lista, no solo tu&nbsp;CV.</h1>
        <p className="bajada">{PORTADA.bajada}</p>
        <div className="ctas">
          <Link href="/editor" data-cta="portada" className={buttonVariants({ size: "lg" })}>
            Crear mi CV gratis
            <ArrowRightIcon size={20} weight="bold" />
          </Link>
          <Link href="/plantillas-cv-gratis" className={buttonVariants({ variant: "outline", size: "lg" })}>
            Ver plantillas
          </Link>
        </div>
      </div>
      <div className="n-hojas" aria-hidden="true">
        <Hoja nombre="bodega-moderno" prioridad sizes="(min-width: 900px) 360px, 62vw" className="h-izq" />
        <Hoja nombre="salmones-compacto" prioridad sizes="(min-width: 900px) 360px, 62vw" className="h-der" />
        <Hoja nombre="mineria-ats-visual" prioridad sizes="(min-width: 900px) 360px, 62vw" className="h-cen" />
      </div>
      <div className="n-duna" aria-hidden="true" />
      <ul className="ancho n-trust">
        {PORTADA.confianza.map((t) => (
          <li key={t}>
            <CheckIcon size={17} weight="bold" />
            {t}
          </li>
        ))}
      </ul>
    </section>
  )
}
