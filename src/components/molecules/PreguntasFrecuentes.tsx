import { PlusIcon } from "@phosphor-icons/react/dist/ssr"
import { Text } from "@/components/atoms/Text"
import { JsonLd } from "@/components/seo/JsonLd"
import type { Pregunta } from "@/lib/contenido-inicio"

/** Preguntas visibles y su FAQPage desde la misma lista: no pueden decir cosas distintas. */
export function PreguntasFrecuentes({ preguntas }: { preguntas: Pregunta[] }) {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: preguntas.map(({ pregunta, respuesta }) => ({
      "@type": "Question",
      name: pregunta,
      acceptedAnswer: { "@type": "Answer", text: respuesta },
    })),
  }

  return (
    <div className="border-b border-border-subtle">
      <JsonLd data={faqJsonLd} />
      {preguntas.map(({ pregunta, respuesta }, i) => (
        <details key={pregunta} name="preguntas" open={i === 0} className="acordeon group border-t border-border-subtle">
          <summary className="grid min-h-16 cursor-pointer list-none grid-cols-[1fr_20px] items-center gap-4 py-3.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action-primary md:min-h-19">
            <h3 className="font-noche text-[22px] font-medium leading-tight tracking-[-.015em] md:text-[26px]">{pregunta}</h3>
            <PlusIcon size={20} aria-hidden="true" className="transition-transform duration-300 ease-suave group-open:rotate-45 motion-reduce:transition-none" />
          </summary>
          <Text className="max-w-2xl pb-6 pr-6 text-[17px]">{respuesta}</Text>
        </details>
      ))}
    </div>
  )
}
