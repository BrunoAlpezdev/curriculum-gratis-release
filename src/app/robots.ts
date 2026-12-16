import type { MetadataRoute } from "next"
import { SITE_URL, absoluteUrl } from "@/lib/seo"

/* El sitio quiere aparecer en respuestas de IA, asi que se nombra a sus bots.
   Ojo: Cloudflare puede anteponer su propio bloque y responder 403 por su cuenta
   (panel: AI Crawl Control); este archivo no lo puede anular. */
const BOTS_IA = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "meta-externalagent",
  "MistralAI-User",
  "CCBot",
]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: "Googlebot", allow: "/" },
      { userAgent: BOTS_IA, allow: "/" },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: SITE_URL,
  }
}
