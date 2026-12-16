import { portadaEnMarkdown } from "@/lib/contenido-markdown"
import { SITE_URL } from "@/lib/seo"

export const dynamic = "force-static"

export function GET() {
  return new Response(portadaEnMarkdown(), {
    headers: { "Content-Type": "text/markdown; charset=utf-8", Link: `<${SITE_URL}>; rel="canonical"` },
  })
}
