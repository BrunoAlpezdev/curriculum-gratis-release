import { cn } from "@/components/ui/cn"

interface HojaProps {
  /** Nombre del archivo en public/inicio/cv, sin extension. */
  nombre: string
  alt?: string
  sizes?: string
  prioridad?: boolean
  className?: string
}

/** Un CV de ejemplo como hoja de papel. Las capturas ya vienen en dos anchos. */
export function Hoja({
  nombre,
  alt = "",
  sizes = "(min-width: 900px) 350px, 72vw",
  prioridad = false,
  className,
}: HojaProps) {
  return (
    <div className={cn("overflow-hidden rounded bg-white shadow-hoja", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element -- ya optimizada en public/, sin pasar por el optimizador */}
      <img
        src={`/inicio/cv/${nombre}.webp`}
        srcSet={`/inicio/cv/${nombre}-s.webp 600w, /inicio/cv/${nombre}.webp 900w`}
        sizes={sizes}
        alt={alt}
        width={900}
        height={1273}
        loading={prioridad ? "eager" : "lazy"}
        decoding="async"
        className="size-full object-cover object-top"
      />
    </div>
  )
}
