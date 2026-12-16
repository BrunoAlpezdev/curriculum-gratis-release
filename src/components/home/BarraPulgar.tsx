"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { ArrowRightIcon } from "@phosphor-icons/react"
import { buttonVariants } from "@/components/atoms/Button"
import { cn } from "@/components/ui/cn"

/**
 * Boton fijo al alcance del pulgar (solo celular), visible entre el CTA de la
 * portada y el del cierre. De paso aclara u oscurece el encabezado segun la
 * seccion que tiene detras. Se mide con rects y no con IntersectionObserver: un
 * salto rapido cruza el boton sin intersectarlo y el observer no avisa.
 */
export function BarraPulgar() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    let cuadro = 0
    const cabecera = document.getElementById("cabecera")
    const portada = document.querySelector('[data-cta="portada"]')
    const cierre = document.querySelector('[data-cta="cierre"]')
    const oscuras = [...document.querySelectorAll('[data-nav="oscuro"]')]

    function medir() {
      cuadro = 0
      if (portada && cierre) {
        setVisible(portada.getBoundingClientRect().bottom < 60 && cierre.getBoundingClientRect().top > innerHeight)
      }
      const sobreOscuro = oscuras.some((s) => {
        const caja = s.getBoundingClientRect()
        return caja.top <= 36 && caja.bottom >= 36
      })
      if (cabecera) cabecera.dataset.tono = sobreOscuro ? "oscuro" : "claro"
    }
    function pedir() {
      if (!cuadro) cuadro = requestAnimationFrame(medir)
    }
    pedir()
    addEventListener("scroll", pedir, { passive: true })
    addEventListener("resize", pedir, { passive: true })
    return () => {
      cancelAnimationFrame(cuadro)
      removeEventListener("scroll", pedir)
      removeEventListener("resize", pedir)
    }
  }, [])

  return (
    <div className="pulgar" data-visible={visible} inert={!visible}>
      <Link href="/editor" className={cn(buttonVariants({ size: "lg" }), "w-full shadow-xl")}>
        Crear mi CV gratis
        <ArrowRightIcon size={20} weight="bold" />
      </Link>
    </div>
  )
}
