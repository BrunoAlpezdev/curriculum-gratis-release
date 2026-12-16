import { Hoja } from "@/components/home/Hoja"
import { Hora } from "@/components/home/Hora"
import { INCLUYE } from "@/lib/contenido-inicio"

export function QueIncluye() {
  return (
    <section className="secc d-in" data-nav="oscuro">
      <div className="ancho">
        <div>
          <Hora hora="23:10" />
          <h2 className="t2">CV, carta y revisión. A dormir.</h2>
          <p className="bajada">
            Todo esto es gratis y queda guardado en tu navegador. La IA y el correo se usan solo si tú quieres.
          </p>
        </div>
        <div className="d-hojas" aria-hidden="true">
          <Hoja nombre="carta" sizes="(min-width: 900px) 350px, 58vw" />
          <Hoja nombre="enfermeria-ats-visual" sizes="(min-width: 900px) 350px, 58vw" />
        </div>
        <ul className="d-lista">
          {INCLUYE.map((item) => (
            <li key={item.nombre}>
              <i aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path className="tick" pathLength="1" d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
              </i>
              <div>
                <h3>{item.nombre}</h3>
                <p>{item.texto}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
