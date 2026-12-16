import { cn } from "@/components/ui/cn"

interface FotoProps {
  /** Base del archivo en public/inicio: existen <nombre>-v (celular) y <nombre>-h (escritorio). */
  nombre: string
  prioridad?: boolean
  className?: string
}

/** Fotografia de fondo con encuadre distinto en celular y escritorio. */
export function Foto({ nombre, prioridad = false, className }: FotoProps) {
  return (
    <picture className={cn("cielo", className)}>
      <source media="(min-width: 900px)" srcSet={`/inicio/${nombre}-h.webp`} />
      <img
        src={`/inicio/${nombre}-v.webp`}
        alt=""
        width={1024}
        height={1536}
        loading={prioridad ? "eager" : "lazy"}
        fetchPriority={prioridad ? "high" : "auto"}
        decoding="async"
      />
    </picture>
  )
}
