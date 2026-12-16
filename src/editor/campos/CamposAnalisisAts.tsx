"use client"

import { useState, useMemo } from "react"
import { CheckCircleIcon, XCircleIcon, ArrowRightIcon } from "@phosphor-icons/react"
import { Badge } from "@/components/atoms/Badge"
import { Surface } from "@/components/atoms/Surface"
import { Text } from "@/components/atoms/Text"
import { Textarea } from "@/components/atoms/Textarea"
import { useCurriculumStore } from "@/lib/store"
import { analizar } from "@/lib/analisis-ats"

export const CONSEJOS_ANALISIS_ATS = [
  "Pega la descripción del puesto al que postulas. Comparamos las palabras clave con las que ya están en tu CV.",
  "Una coincidencia de 70% o más es buena. Menos de 40% significa que el CV está mal alineado con el puesto.",
  "No rellenes tu CV con palabras sueltas solo por pasar un ATS: los reclutadores detectan el relleno al instante.",
  "El análisis es 100% local, la descripción nunca sale de tu navegador.",
]

export function CamposAnalisisAts() {
  const datos = useCurriculumStore((s) => s.datos)
  const [jd, setJd] = useState("")

  const resultado = useMemo(() => analizar(jd, datos), [jd, datos])
  const porcentaje = resultado.totalClaves > 0
    ? Math.round((resultado.encontradas / resultado.totalClaves) * 100)
    : 0

  const colorPorcentaje =
    porcentaje >= 70
      ? "text-success"
      : porcentaje >= 40
        ? "text-warning"
        : "text-danger"

  return (
    <>
      <Textarea
        label="Texto del aviso de trabajo"
        placeholder="Pega aquí el texto del aviso de trabajo..."
        value={jd}
        onChange={(e) => setJd(e.target.value)}
        rows={5}
      />

      {jd.trim().length > 0 && resultado.totalClaves > 0 && (
        <Surface variant="panelMuted" className="flex flex-col gap-3 p-3">
          <div className="flex items-baseline justify-between">
            <Text as="span" variant="label">
              Coincidencia con el puesto
            </Text>
            <span className={`font-display text-4xl font-bold tabular-nums ${colorPorcentaje}`}>
              {porcentaje}%
            </span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-border-subtle">
            <div
              className={`h-full rounded-full transition-all ${
                porcentaje >= 70
                  ? "bg-success"
                  : porcentaje >= 40
                    ? "bg-warning"
                    : "bg-danger"
              }`}
              style={{ width: `${porcentaje}%` }}
            />
          </div>
          <Text variant="caption">
            {resultado.encontradas} de {resultado.totalClaves} palabras clave presentes en tu CV
          </Text>

          <div className="flex flex-col gap-2">
            <Text as="p" variant="label">
              Palabras que faltan en tu CV
            </Text>
            <div className="flex flex-wrap gap-1.5">
              {resultado.palabras.flatMap((p) => !p.enCv ? [
                  <Badge
                    key={p.palabra}
                    variant="danger"
                    title={`Aparece ${p.frecuencia}× en la oferta`}
                  >
                    <XCircleIcon size={12} weight="fill" />
                    {p.palabra}
                  </Badge>,
                ] : [])}
            </div>
            <Text as="p" variant="label" className="mt-1">
              Palabras que ya tienes
            </Text>
            <div className="flex flex-wrap gap-1.5">
              {resultado.palabras.flatMap((p) => p.enCv ? [
                  <Badge
                    key={p.palabra}
                    variant="success"
                  >
                    <CheckCircleIcon size={12} weight="fill" />
                    {p.palabra}
                  </Badge>,
                ] : [])}
            </div>
          </div>

          {resultado.recomendaciones.length > 0 && (
            <div className="flex flex-col gap-2 border-t border-border-subtle pt-3">
              <Text as="p" variant="label">
                Acciones sugeridas
              </Text>
              {resultado.recomendaciones.map((recomendacion) => (
                <Surface key={recomendacion.id} variant="panel" className="rounded-xl p-3">
                  <div className="flex items-start gap-2">
                    <ArrowRightIcon size={16} className="mt-0.5 shrink-0 text-action-primary" />
                    <div className="min-w-0 flex-1">
                      <Text as="p" variant="strong" className="text-sm">
                        {recomendacion.titulo}
                      </Text>
                      <Text variant="caption" className="mt-1 leading-relaxed">
                        {recomendacion.descripcion}
                      </Text>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {recomendacion.palabras.map((palabra) => (
                          <Badge key={palabra} variant="accent">
                            {palabra}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </Surface>
              ))}
            </div>
          )}
        </Surface>
      )}
    </>
  )
}
