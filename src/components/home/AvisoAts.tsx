"use client"

import Link from "next/link"
import { useState, type CSSProperties } from "react"
import { ArrowRightIcon } from "@phosphor-icons/react"
import { buttonVariants } from "@/components/atoms/Button"
import { Hora } from "@/components/home/Hora"
import { cn } from "@/components/ui/cn"
import { compararConAviso, tokenizar } from "@/lib/analisis-ats"
import { AVISO_EJEMPLO } from "@/lib/contenido-inicio"

interface Trozo {
  texto: string
  tipo: "presente" | "falta" | "neutro"
  cierre: string
}

/** Parte el aviso en trozos, juntando palabras vecinas del mismo tipo. */
function partirAviso(aviso: string, textoCv: string): Trozo[] {
  const enCv = new Set(tokenizar(textoCv))
  const trozos: Trozo[] = []
  for (const cruda of aviso.split(" ")) {
    const [, palabra, puntuacion] = cruda.match(/^(.*?)([.,:;]*)$/) ?? ["", cruda, ""]
    const tokens = tokenizar(palabra)
    const tipo = tokens.length === 0 ? "neutro" : tokens.every((t) => enCv.has(t)) ? "presente" : "falta"
    const ultimo = trozos.at(-1)
    if (ultimo && ultimo.tipo === tipo && !ultimo.cierre) {
      ultimo.texto += ` ${palabra}`
      ultimo.cierre = puntuacion
    } else {
      trozos.push({ texto: palabra, tipo, cierre: puntuacion })
    }
  }
  return trozos
}

const TROZOS = partirAviso(AVISO_EJEMPLO.texto, AVISO_EJEMPLO.textoCv)

export function AvisoAts() {
  const [sumadas, setSumadas] = useState<string[]>([])
  const palabras = compararConAviso(AVISO_EJEMPLO.texto, [AVISO_EJEMPLO.textoCv, ...sumadas].join(" "))
  const presentes = palabras.filter((p) => p.enCv).length
  const porcentaje = Math.round((presentes / palabras.length) * 100)

  function alternar(texto: string) {
    setSumadas((s) => (s.includes(texto) ? s.filter((t) => t !== texto) : [...s, texto]))
  }

  return (
    <section className="secc d-osc d-ats" data-nav="oscuro">
      <div className="ancho">
        <div>
          <Hora hora="22:50" />
          <h2 className="t2">Antes de postular, compáralo con el aviso</h2>
          <p className="bajada">
            Las palabras encerradas están en la oferta y no en el CV. Toca las que de verdad sabes hacer.
          </p>
          <div className="d-barra" style={{ "--n": porcentaje } as CSSProperties}>
            <p aria-hidden="true">
              <b className="tabular-nums" />% de coincidencia
            </p>
            <i aria-hidden="true">
              <b />
            </i>
            <p className="d-est" aria-live="polite">
              <span className="sr-only">{porcentaje}% de coincidencia. </span>
              {presentes} de {palabras.length} palabras
              {presentes === palabras.length && ". Ahora escríbelas en tu experiencia."}
            </p>
          </div>
        </div>
        <div className="d-aviso">
          <b>Se busca</b>
          <h3>{AVISO_EJEMPLO.cargo}</h3>
          <p>
            {TROZOS.map((t, i) => (
              <span key={i} className={cn(t.tipo === "presente" && "font-semibold")}>
                {t.tipo === "falta" ? (
                  <button type="button" aria-pressed={sumadas.includes(t.texto)} onClick={() => alternar(t.texto)}>
                    {t.texto}
                  </button>
                ) : (
                  t.texto
                )}
                {t.cierre}{" "}
              </span>
            ))}
          </p>
          <small>Aviso de ejemplo</small>
        </div>
        <Link
          href="/editor?plantilla=ats-visual"
          className={cn(buttonVariants({ variant: "outline", size: "lg" }), "mt-7 w-full md:w-auto md:justify-self-start")}
        >
          Revisar mi CV gratis
          <ArrowRightIcon size={20} weight="bold" />
        </Link>
      </div>
    </section>
  )
}
