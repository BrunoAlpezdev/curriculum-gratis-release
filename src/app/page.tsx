import { AvisoAts } from "@/components/home/AvisoAts"
import { BarraPulgar } from "@/components/home/BarraPulgar"
import { Cierre } from "@/components/home/Cierre"
import { GaleriaPlantillas } from "@/components/home/GaleriaPlantillas"
import { Guias } from "@/components/home/Guias"
import { PasosReloj } from "@/components/home/PasosReloj"
import { Portada } from "@/components/home/Portada"
import { QueIncluye } from "@/components/home/QueIncluye"
import { PreguntasFrecuentes } from "@/components/molecules/PreguntasFrecuentes"
import { SiteFooter } from "@/components/molecules/SiteFooter"
import { SiteHeader } from "@/components/molecules/SiteHeader"
import { JsonLd } from "@/components/seo/JsonLd"
import { PASOS, PREGUNTAS } from "@/lib/contenido-inicio"
import "@/components/home/home.css"

const HOW_TO_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "Cómo crear un curriculum vitae gratis en Chile",
  description:
    "Guía rápida para hacer un CV gratis online, elegir una plantilla profesional y descargar el currículum en PDF.",
  totalTime: "PT10M",
  step: PASOS.map((paso) => ({ "@type": "HowToStep", name: paso.nombre, text: paso.texto })),
}

export default function Home() {
  return (
    <>
      <JsonLd data={HOW_TO_JSON_LD} />
      <SiteHeader sobreFoto />
      <main id="contenido" className="inicio">
        <Portada />
        <GaleriaPlantillas />
        <PasosReloj />
        <AvisoAts />
        <QueIncluye />
        <Guias />
        <section className="secc d-faq">
          <div className="ancho">
            <h2 className="t2">Preguntas frecuentes</h2>
            <PreguntasFrecuentes preguntas={PREGUNTAS} />
          </div>
        </section>
        <Cierre />
      </main>
      <SiteFooter />
      <BarraPulgar />
    </>
  )
}
