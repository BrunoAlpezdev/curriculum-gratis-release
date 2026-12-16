import { PLANTILLAS } from "@/lib/constantes"
import { GUIAS, INCLUYE, PASOS, PORTADA, PREGUNTAS } from "@/lib/contenido-inicio"
import { SITE_NAME, absoluteUrl } from "@/lib/seo"

/** La portada en Markdown, para /llms.txt y /index.md. Sale del mismo contenido que la pagina. */
export function portadaEnMarkdown(): string {
  return `# ${SITE_NAME}

> Creador de curriculum vitae gratis para Chile: 7 plantillas, formato Harvard y ATS, carta de presentación y descarga en PDF sin registro ni marca de agua.

${PORTADA.bajada}

Editor: ${absoluteUrl("/editor")}

## Cómo crear un CV

${PASOS.map((p, i) => `${i + 1}. ${p.nombre}: ${p.texto}`).join("\n")}

## Plantillas

${PLANTILLAS.map((p) => `- ${p.etiqueta}${p.ats ? " (compatible con ATS)" : ""}: ${p.descripcion}. ${absoluteUrl(`/editor?plantilla=${p.valor}`)}`).join("\n")}

## Qué incluye

${INCLUYE.map((i) => `- ${i.nombre}: ${i.texto}`).join("\n")}

Los datos quedan en el navegador de la persona. Solo se envían al servidor al usar la IA o el correo, que son opcionales y tienen límite diario.

## Guías

${GUIAS.map((g) => `- [${g.nombre}](${absoluteUrl(g.href)}): ${g.texto}`).join("\n")}

## Preguntas frecuentes

${PREGUNTAS.map((p) => `### ${p.pregunta}\n\n${p.respuesta}`).join("\n\n")}
`
}
