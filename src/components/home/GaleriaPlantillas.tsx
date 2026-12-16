"use client"

import Link from "next/link"
import { useRef, useState } from "react"
import { ArrowRightIcon } from "@phosphor-icons/react"
import { Hoja } from "@/components/home/Hoja"
import { Hora } from "@/components/home/Hora"
import { PLANTILLAS } from "@/lib/constantes"

const centro = (el: HTMLElement) => el.offsetLeft + el.offsetWidth / 2

export function GaleriaPlantillas() {
  const [activa, setActiva] = useState(0)
  const carrilRef = useRef<HTMLUListElement>(null)
  const pausaRef = useRef<ReturnType<typeof setTimeout>>(undefined)

  function irA(i: number) {
    const carril = carrilRef.current
    const hoja = carril?.children[i]
    setActiva(i)
    if (!carril || !(hoja instanceof HTMLElement)) return
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    carril.scrollTo({ left: centro(hoja) - carril.clientWidth / 2, behavior: quieto ? "auto" : "smooth" })
  }

  /* El dedo manda: cuando el carrusel se detiene, se marca la hoja mas centrada. */
  function alDeslizar() {
    clearTimeout(pausaRef.current)
    pausaRef.current = setTimeout(() => {
      const carril = carrilRef.current
      if (!carril) return
      const medio = carril.scrollLeft + carril.clientWidth / 2
      const distancias = Array.from(carril.children, (li) =>
        li instanceof HTMLElement ? Math.abs(centro(li) - medio) : Infinity,
      )
      setActiva(distancias.indexOf(Math.min(...distancias)))
    }, 90)
  }

  return (
    <section className="secc d-osc d-pl" data-nav="oscuro">
      <div className="ancho">
        <Hora hora="21:42" />
        <h2 className="t2">Pruébate las 7 plantillas de CV gratis</h2>
        <p className="bajada">Desliza la hoja o toca una miniatura. Es el mismo CV, cambia solo el diseño.</p>
      </div>
      <ul ref={carrilRef} onScroll={alDeslizar} className="carril d-gal" tabIndex={0} aria-label="Plantillas">
        {PLANTILLAS.map((p) => (
          <li key={p.valor}>
            <Hoja nombre={`enfermeria-${p.valor}`} alt={`CV de ejemplo con la plantilla ${p.etiqueta}`} sizes="(min-width: 900px) 440px, 82vw" />
            <div className="d-ficha">
              <h3>
                {p.etiqueta} {p.ats && <small>ATS</small>}
              </h3>
              <p>{p.descripcion}</p>
              <Link href={`/editor?plantilla=${p.valor}`} className="liga">
                Usar {p.etiqueta}
                <ArrowRightIcon size={18} weight="bold" />
              </Link>
            </div>
          </li>
        ))}
      </ul>
      <div className="d-mini" role="group" aria-label="Elegir plantilla">
        {PLANTILLAS.map((p, i) => (
          <button key={p.valor} type="button" onClick={() => irA(i)} aria-pressed={i === activa} aria-label={p.etiqueta}>
            <Hoja nombre={`enfermeria-${p.valor}`} sizes="60px" className="size-full rounded-none shadow-none" />
          </button>
        ))}
      </div>
    </section>
  )
}
