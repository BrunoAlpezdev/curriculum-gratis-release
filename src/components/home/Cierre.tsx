import Link from "next/link"
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr"
import { buttonVariants } from "@/components/atoms/Button"
import { Foto } from "@/components/home/Foto"
import { Hoja } from "@/components/home/Hoja"
import { Hora } from "@/components/home/Hora"

export function Cierre() {
  return (
    <section className="d-fin">
      <Foto nombre="mesa-noche" />
      <Foto nombre="mesa-alba" className="d-alba" />
      <div className="ancho">
        <Hora dia="Lunes" hora="8:00" />
        <h2 className="t2">Tu CV ya está listo para enviar.</h2>
        <div className="ctas">
          <Link href="/editor" data-cta="cierre" className={buttonVariants({ size: "lg" })}>
            Crear mi CV gratis
            <ArrowRightIcon size={20} weight="bold" />
          </Link>
        </div>
      </div>
      <div className="d-fin-hoja" aria-hidden="true">
        <Hoja nombre="enfermeria-ats-visual" sizes="(min-width: 900px) 340px, 210px" />
      </div>
    </section>
  )
}
