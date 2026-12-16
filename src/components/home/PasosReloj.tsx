"use client"

import { useEffect, useRef, useState, type CSSProperties } from "react"
import { PASOS } from "@/lib/contenido-inicio"

const INICIO = PASOS[0].minuto
const FIN = PASOS[PASOS.length - 1].minuto

const formatear = (minuto: number) => `${Math.floor(minuto / 60)}:${String(minuto % 60).padStart(2, "0")}`

export function PasosReloj() {
  const listaRef = useRef<HTMLOListElement>(null)
  const [{ minuto, paso }, setReloj] = useState({ minuto: INICIO, paso: 0 })

  // El reloj sigue al scroll: sincronizacion con el viewport, no con React.
  useEffect(() => {
    let cuadro = 0
    function medir() {
      cuadro = 0
      const lista = listaRef.current
      if (!lista) return
      const caja = lista.getBoundingClientRect()
      if (caja.bottom < 0 || caja.top > innerHeight) return
      const linea = innerHeight * 0.55
      const topes = Array.from(lista.children, (li) => li.getBoundingClientRect().top)
      const i = topes.filter((t) => t <= linea).length - 1
      const actual = Math.max(0, i)
      const hayTramo = i >= 0 && i < PASOS.length - 1
      const avance = hayTramo ? (linea - topes[i]) / (topes[i + 1] - topes[i]) : 0
      const tramo = hayTramo ? PASOS[i + 1].minuto - PASOS[i].minuto : 0
      const nuevo = Math.round(PASOS[actual].minuto + tramo * avance)
      setReloj((r) => (r.minuto === nuevo && r.paso === actual ? r : { minuto: nuevo, paso: actual }))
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
    <section className="d-osc d-fu" data-nav="oscuro">
      <div className="ancho">
        <div className="d-reloj" aria-hidden="true">
          <p>Domingo</p>
          <time className="tabular-nums">{formatear(minuto)}</time>
          <i>
            <b style={{ transform: `scaleX(${(minuto - INICIO) / (FIN - INICIO)})` }} />
          </i>
        </div>
        <div className="d-fu-txt">
          <h2 className="t2">Cuatro pasos, sin vueltas</h2>
          <ol ref={listaRef}>
            {PASOS.map((p) => (
              <li key={p.nombre}>
                <h3>{p.nombre}</h3>
                <p>{p.texto}</p>
                <figure className="d-pant" style={{ "--y": p.corte } as CSSProperties}>
                  <Captura nombre={p.imagen} alt={`Pantalla del editor: ${p.nombre.toLowerCase()}`} />
                </figure>
              </li>
            ))}
          </ol>
        </div>
        <div className="d-fono" aria-hidden="true">
          {PASOS.map((p, i) => (
            <Captura key={p.imagen} nombre={p.imagen} activa={i === paso} />
          ))}
        </div>
      </div>
    </section>
  )
}

function Captura({ nombre, alt = "", activa }: { nombre: string; alt?: string; activa?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- ya optimizada en public/
    <img
      src={`/inicio/${nombre}.webp`}
      alt={alt}
      width={780}
      height={1520}
      loading="lazy"
      decoding="async"
      data-activa={activa}
    />
  )
}
