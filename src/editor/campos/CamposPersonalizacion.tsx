"use client"

import { useState } from "react"
import {
  DotsSixVerticalIcon,
  ArrowUpIcon,
  ArrowDownIcon,
} from "@phosphor-icons/react"
import { useCurriculumStore } from "@/lib/store"
import {
  COLORES_TEMA,
  PLANTILLAS,
  FUENTES,
  FUENTE_CSS,
  ETIQUETAS_SECCION_ORDENABLE,
  ORDEN_SECCIONES_INICIAL,
} from "@/lib/constantes"
import { Badge } from "@/components/atoms/Badge"
import { Button } from "@/components/atoms/Button"
import { Text } from "@/components/atoms/Text"
import { cn } from "@/components/ui/cn"
import type { ColorTema, PlantillaId, FuenteId, IdiomaCv, SeccionOrdenable } from "@/types"

export const CONSEJOS_PERSONALIZACION = [
  "Plantilla: las marcadas con ATS pasan los filtros automáticos de las empresas grandes. Si envías tu CV por un portal de empleo, usa una de esas.",
  "Color: azul o negro para roles corporativos, finanzas, derecho. Colores más fuertes si postulas a diseño o creatividad.",
  "Fuente: las Serif (con remates) van bien para roles clásicos. Las Sans-serif son más modernas y van mejor para tech.",
  "Menos es más: un CV recargado visualmente distrae. El contenido tiene que ser la estrella, no el diseño.",
  "Idioma: cambia solo los títulos de las secciones. Tus datos los tienes que escribir tú en el idioma del país al que postulas.",
]

function reordenar<T>(arr: T[], desde: number, hacia: number): T[] {
  const copia = [...arr]
  const [movido] = copia.splice(desde, 1)
  if (movido !== undefined) copia.splice(hacia, 0, movido)
  return copia
}

const IDIOMAS_CV: { valor: IdiomaCv; etiqueta: string; descripcion: string }[] = [
  { valor: "es", etiqueta: "Español", descripcion: "CV en español" },
  { valor: "en", etiqueta: "English", descripcion: "CV in English" },
]

export function CamposPersonalizacion({ modo = "cv" }: { modo?: "cv" | "carta" } = {}) {
  const personalizacion = useCurriculumStore((s) => s.personalizacion)
  const set = useCurriculumStore((s) => s.setPersonalizacion)
  const [arrastrando, setArrastrando] = useState<number | null>(null)
  const [sobreIndex, setSobreIndex] = useState<number | null>(null)
  const ordenSecciones = personalizacion.ordenSecciones ?? ORDEN_SECCIONES_INICIAL

  function actualizarOrden(nuevo: SeccionOrdenable[]) {
    set({ ordenSecciones: nuevo })
  }

  function moverArriba(i: number) {
    if (i === 0) return
    actualizarOrden(reordenar(ordenSecciones, i, i - 1))
  }

  function moverAbajo(i: number) {
    if (i === ordenSecciones.length - 1) return
    actualizarOrden(reordenar(ordenSecciones, i, i + 1))
  }

  return (
    <>
      <fieldset className="flex flex-col gap-1.5">
        <Text as="legend" variant="label">Idioma del CV</Text>
        <div className="grid grid-cols-2 gap-2">
          {IDIOMAS_CV.map((i) => (
            <Button
              key={i.valor}
              type="button"
              onClick={() => set({ idiomaCv: i.valor })}
              aria-pressed={(personalizacion.idiomaCv ?? "es") === i.valor}
              variant={(personalizacion.idiomaCv ?? "es") === i.valor ? "choiceActive" : "choice"}
              size="none"
              className="block p-2.5"
            >
              <Text variant="strong" className="text-sm">{i.etiqueta}</Text>
              <Text variant="caption" className="mt-0.5">{i.descripcion}</Text>
            </Button>
          ))}
        </div>
      </fieldset>

      {modo === "cv" && (
      <fieldset className="flex flex-col gap-1.5">
        <Text as="legend" variant="label">Plantilla</Text>
        <div className="grid grid-cols-2 gap-2">
          {PLANTILLAS.map((p) => (
            <Button
              key={p.valor}
              type="button"
              onClick={() => set({ plantilla: p.valor as PlantillaId })}
              aria-pressed={personalizacion.plantilla === p.valor}
              variant={personalizacion.plantilla === p.valor ? "choiceActive" : "choice"}
              size="none"
              className="flex flex-col items-stretch justify-start gap-0 overflow-hidden p-0"
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- miniatura ya optimizada en public/ */}
              <img
                src={`/inicio/cv/enfermeria-${p.valor}-s.webp`}
                alt=""
                width={600}
                height={849}
                loading="lazy"
                decoding="async"
                className="aspect-[5/4] w-full border-b border-border-subtle bg-white object-cover object-top"
              />
              <div className="p-3">
              <div className="flex items-center gap-1.5">
                <Text variant="strong" className="text-sm">{p.etiqueta}</Text>
                {p.ats && (
                  <Badge variant="neutral" className="px-1.5 py-0.5 text-[11px]">
                    ATS
                  </Badge>
                )}
              </div>
              <Text variant="caption" className="mt-0.5 font-normal">{p.descripcion}</Text>
              </div>
            </Button>
          ))}
        </div>
      </fieldset>
      )}

      <fieldset className="flex flex-col gap-2">
        <Text as="legend" variant="label">Color</Text>
        <div className="flex flex-wrap gap-3 p-1">
          {COLORES_TEMA.map((c) => (
            <Button
              key={c.valor}
              type="button"
              onClick={() => set({ color: c.valor as ColorTema })}
              aria-label={`Color ${c.etiqueta}`}
              aria-pressed={personalizacion.color === c.valor}
              variant="plain"
              size="none"
              className={cn(
                "size-11 rounded-full",
                personalizacion.color === c.valor
                  && "ring-2 ring-text-main ring-offset-3 ring-offset-app-bg",
              )}
              style={{ backgroundColor: c.hex }}
            />
          ))}
        </div>
      </fieldset>

      <fieldset className="flex flex-col gap-1.5">
        <Text as="legend" variant="label">Fuente</Text>
        <div className="grid grid-cols-1 gap-2">
          {FUENTES.map((f) => (
            <Button
              key={f.valor}
              type="button"
              onClick={() => set({ fuente: f.valor as FuenteId })}
              aria-pressed={(personalizacion.fuente ?? "inter") === f.valor}
              variant={(personalizacion.fuente ?? "inter") === f.valor ? "choiceActive" : "choice"}
              size="none"
              className="flex min-h-12 items-center justify-start gap-2 px-3.5"
            >
              <Text
                as="span"
                variant="strong"
                className="text-sm"
                style={{ fontFamily: FUENTE_CSS[f.valor] }}
              >
                {f.etiqueta}
              </Text>
              <Text as="span" variant="caption">{f.tipo}</Text>
            </Button>
          ))}
        </div>
      </fieldset>

      {modo === "cv" && (
      <fieldset className="flex flex-col gap-1.5">
        <Text as="legend" variant="label">
          Orden de secciones
        </Text>
        <Text variant="caption" className="-mt-1">
          Arrastra o usa las flechas. En Barra a un lado, competencias e idiomas se muestran en la barra lateral.
        </Text>
        <div className="flex flex-col gap-1.5 mt-1" role="list">
          {ordenSecciones.map((id, i) => (
            <div
              key={id}
              role="listitem"
              draggable
              onDragStart={() => setArrastrando(i)}
              onDragEnter={() => setSobreIndex(i)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault()
                if (arrastrando !== null && arrastrando !== i) {
                  actualizarOrden(reordenar(ordenSecciones, arrastrando, i))
                }
                setArrastrando(null)
                setSobreIndex(null)
              }}
              onDragEnd={() => {
                setArrastrando(null)
                setSobreIndex(null)
              }}
              className={cn(
                "flex items-center gap-2 rounded-xl border bg-panel py-1 pl-3 pr-1 transition-colors",
                arrastrando === i
                  ? "opacity-40 border-action-primary"
                  : sobreIndex === i && arrastrando !== null
                    ? "border-action-primary bg-action-soft"
                    : "border-border-subtle",
              )}
            >
              <DotsSixVerticalIcon
                size={16}
                className="text-text-muted cursor-grab active:cursor-grabbing shrink-0"
              />
              <Text as="span" variant="small" className="flex-1">
                {ETIQUETAS_SECCION_ORDENABLE[id]}
              </Text>
              <Button
                type="button"
                onClick={() => moverArriba(i)}
                disabled={i === 0}
                variant="iconSubtle"
                size="none"
                className="size-11 disabled:cursor-not-allowed"
                aria-label={`Subir ${ETIQUETAS_SECCION_ORDENABLE[id]}`}
              >
                <ArrowUpIcon size={18} />
              </Button>
              <Button
                type="button"
                onClick={() => moverAbajo(i)}
                disabled={i === ordenSecciones.length - 1}
                variant="iconSubtle"
                size="none"
                className="size-11 disabled:cursor-not-allowed"
                aria-label={`Bajar ${ETIQUETAS_SECCION_ORDENABLE[id]}`}
              >
                <ArrowDownIcon size={18} />
              </Button>
            </div>
          ))}
        </div>
      </fieldset>
      )}
    </>
  )
}
