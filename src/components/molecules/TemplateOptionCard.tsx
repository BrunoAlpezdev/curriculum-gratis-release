import Link from "next/link"
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr"
import { Badge } from "@/components/atoms/Badge"
import { Text } from "@/components/atoms/Text"
import { Hoja } from "@/components/home/Hoja"
import type { PlantillaId } from "@/types"

const USO_PLANTILLA: Record<PlantillaId, string> = {
  clasico: "Para procesos tradicionales, postulaciones corporativas y formato Harvard.",
  "ats-visual": "Para portales laborales, cuando quieres algo de color sin complicar la lectura ATS.",
  moderno: "Para tecnología, operaciones, ventas o roles donde conviene destacar competencias.",
  minimalista: "Para un CV claro y elegante que también pase filtros ATS.",
  colorido: "Para perfiles creativos o comerciales, donde importa diferenciarse.",
  ejecutivo: "Para perfiles senior, gerencia y postulaciones formales donde pesa la trayectoria.",
  compacto: "Para trayectorias largas que tienen que caber en una sola página.",
}

interface TemplateOptionCardProps {
  id: PlantillaId
  nombre: string
  descripcion: string
  ats: boolean
  prioridad?: boolean
}

/** La hoja completa es el enlace: en celular se toca la plantilla, no un boton chico. */
export function TemplateOptionCard({ id, nombre, descripcion, ats, prioridad }: TemplateOptionCardProps) {
  return (
    <Link href={`/editor?plantilla=${id}`} className="group block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-action-primary">
      <div className="overflow-hidden rounded-2xl bg-panel-muted px-6 pt-6">
        <Hoja
          nombre={`enfermeria-${id}`}
          alt={`CV de ejemplo con la plantilla ${nombre}`}
          prioridad={prioridad}
          sizes="(min-width: 1024px) 320px, (min-width: 640px) 45vw, 85vw"
          className="aspect-[900/1010] rounded-b-none transition-transform duration-300 ease-suave group-hover:-translate-y-1.5 motion-reduce:transition-none"
        />
      </div>
      <div className="mt-4 flex items-center gap-2">
        <Text as="h2" variant="panelTitle">{nombre}</Text>
        {ats && <Badge variant="success">ATS</Badge>}
      </div>
      <Text className="mt-1.5">{USO_PLANTILLA[id]}</Text>
      <Text variant="small" className="mt-1">{descripcion}.</Text>
      <span className="mt-2 inline-flex min-h-11 items-center gap-2 font-semibold text-action-strong underline underline-offset-4">
        Usar {nombre}
        <ArrowRightIcon size={18} weight="bold" className="transition-transform duration-200 ease-suave group-hover:translate-x-1 motion-reduce:transition-none" />
      </span>
    </Link>
  )
}
