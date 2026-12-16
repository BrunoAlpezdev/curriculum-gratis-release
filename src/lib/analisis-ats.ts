import type { DatosCurriculum } from "@/types"

const STOPWORDS = new Set([
  // Español
  "para", "con", "por", "sin", "que", "como", "los", "las", "del", "una",
  "uno", "sus", "son", "ser", "sera", "era", "muy", "mas", "este", "esta",
  "estos", "estas", "ese", "esa", "esos", "esas", "qué", "cual", "donde",
  "cuando", "entre", "sobre", "hacia", "hasta", "desde", "tras", "tambien",
  "solo", "pero", "aunque", "mientras", "ademas", "todo", "todos", "toda",
  "todas", "cada", "quien", "cuyo", "cuya", "año", "años", "mes", "meses",
  "dia", "dias", "actualmente", "actual", "actualidad", "empresa", "puesto",
  "cargo", "nivel", "tipo", "uso", "usos", "base", "bases",
  // Inglés
  "the", "and", "with", "for", "from", "this", "that", "these", "those",
  "into", "your", "our", "their", "they", "you", "we", "are", "were",
  "been", "have", "has", "had", "will", "would", "could", "should", "can",
  "may", "might", "must", "some", "any", "all", "most", "more", "than",
  "per", "via", "who", "what", "when", "where", "why", "how", "also",
  "about", "within", "across", "each", "other", "using", "role", "team",
  "work", "working", "job", "position", "candidate", "company", "company's",
  "year", "years", "month", "months", "day", "days",
  // Palabras de 2 letras (umbral bajado a >= 2 para captar siglas como QA/Go):
  // solo conectores frecuentes, nunca siglas tecnicas.
  // Español
  "de", "la", "el", "en", "un", "es", "se", "al", "lo", "su", "mi", "tu",
  "ni", "ya", "le", "os", "te", "me", "he", "ha",
  // Inglés
  "of", "to", "in", "on", "at", "or", "as", "by", "an", "it", "if", "be",
  "do", "we", "us", "so", "my", "up", "no",
])

function normalizar(texto: string): string {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^\w\s+#.-]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
}

function filtrarTokens(textoNormalizado: string): string[] {
  return textoNormalizado
    .split(/\s+/)
    /* El punto y el guion se conservan dentro de la palabra (node.js, e-commerce)
       pero no en los bordes: "horquilla." al final de una frase es "horquilla". */
    .map((t) => t.replace(/^[.-]+|[.-]+$/g, ""))
    .filter((t) => t.length >= 2 && !STOPWORDS.has(t) && !/^\d+$/.test(t))
}

export function tokenizar(texto: string): string[] {
  return filtrarTokens(normalizar(texto))
}

export interface PalabraClave {
  palabra: string
  frecuencia: number
  enCv: boolean
}

export interface RecomendacionAts {
  id: string
  titulo: string
  descripcion: string
  palabras: string[]
}

export interface ResultadoAnalisis {
  totalClaves: number
  encontradas: number
  palabras: PalabraClave[]
  recomendaciones: RecomendacionAts[]
}

export function textoCv(datos: DatosCurriculum): string {
  const partes: string[] = []
  const dp = datos.datosPersonales
  partes.push(dp.nombreCompleto, dp.titulo, dp.ubicacion)
  partes.push(datos.perfil)

  for (const exp of datos.experiencia) {
    partes.push(exp.empresa, exp.cargo, exp.ubicacion, exp.descripcion, exp.logros)
  }
  for (const edu of datos.educacion) {
    partes.push(edu.institucion, edu.titulo, edu.descripcion)
  }
  for (const c of datos.cursos) {
    partes.push(c.nombre, c.institucion)
  }
  for (const p of datos.proyectos) {
    partes.push(p.nombre, p.descripcion, p.tecnologias)
  }
  partes.push(...datos.habilidades)
  for (const i of datos.idiomas) {
    partes.push(i.nombre)
  }
  for (const r of datos.referencias) {
    partes.push(r.nombre, r.cargo, r.empresa, r.relacion)
  }
  for (const seccion of datos.seccionesDestacadas) {
    partes.push(seccion.titulo, ...seccion.items)
  }
  partes.push(datos.disponibilidad, datos.pretensionesRenta)

  return partes.filter(Boolean).join(" ")
}

/** Palabras clave de un aviso y si aparecen en el texto del CV. La usa tambien la portada. */
export function compararConAviso(aviso: string, texto: string): PalabraClave[] {
  const tokens = tokenizar(aviso)
  const frecuencias = new Map<string, number>()
  for (const t of tokens) {
    frecuencias.set(t, (frecuencias.get(t) ?? 0) + 1)
  }

  /* Tokenizamos el texto del CV una sola vez: esto corre en cada tecla del
     textarea de la oferta (useMemo), asi que evitamos el doble trabajo.
     Comparamos por token exacto (no substring) para no marcar "java" como
     presente cuando el CV solo dice "javascript". */
  const cvTokens = new Set(tokenizar(texto))

  return Array.from(frecuencias.entries())
    .map(([palabra, frecuencia]) => ({
      palabra,
      frecuencia,
      enCv: cvTokens.has(palabra),
    }))
    .sort((a, b) => b.frecuencia - a.frecuencia)
    .slice(0, 30)
}

export function analizar(jobDescription: string, datos: DatosCurriculum): ResultadoAnalisis {
  const palabras = compararConAviso(jobDescription, textoCv(datos))
  const encontradas = palabras.filter((p) => p.enCv).length
  return {
    totalClaves: palabras.length,
    encontradas,
    palabras,
    recomendaciones: crearRecomendaciones(datos, palabras),
  }
}

function crearRecomendaciones(
  datos: DatosCurriculum,
  palabras: PalabraClave[],
): RecomendacionAts[] {
  const faltantes = palabras.filter((p) => !p.enCv).slice(0, 10)
  if (faltantes.length === 0) return []

  const principales = faltantes.slice(0, 5).map((p) => p.palabra)
  const recomendaciones: RecomendacionAts[] = [
    {
      id: "perfil",
      titulo: "Ajusta el perfil profesional",
      descripcion: "Si estas palabras representan experiencia real, menciónalas en el perfil con una frase natural sobre tu foco profesional.",
      palabras: principales,
    },
  ]

  if (datos.experiencia.length > 0) {
    recomendaciones.push({
      id: "experiencia",
      titulo: "Conecta keywords con logros reales",
      descripcion: "Revisa tus experiencias y agrega evidencia concreta: contexto, acción e impacto medible. No pegues keywords sueltas.",
      palabras: faltantes.slice(0, 6).map((p) => p.palabra),
    })
  }

  if (datos.proyectos.length > 0) {
    recomendaciones.push({
      id: "proyectos",
      titulo: "Usa proyectos para respaldar habilidades",
      descripcion: "Si alguna keyword corresponde a tecnología, herramienta o método usado, agrégala al proyecto donde realmente la aplicaste.",
      palabras: faltantes.slice(0, 6).map((p) => p.palabra),
    })
  }

  if (datos.habilidades.length < 12) {
    recomendaciones.push({
      id: "habilidades",
      titulo: "Refina la lista de competencias",
      descripcion: "Agrega solo habilidades que puedas defender en entrevista. Prioriza las que se repiten más en la oferta.",
      palabras: faltantes.slice(0, Math.min(6, 12 - datos.habilidades.length)).map((p) => p.palabra),
    })
  }

  return recomendaciones
}
