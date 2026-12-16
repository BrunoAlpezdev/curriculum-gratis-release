/** La portada avanza de la noche del domingo a la mañana del lunes; cada seccion marca su hora. */
export function Hora({ hora, dia = "Domingo" }: { hora: string; dia?: string }) {
  return (
    <p className="d-hora">
      <span>{dia}</span> <time className="tabular-nums">{hora}</time>
    </p>
  )
}
