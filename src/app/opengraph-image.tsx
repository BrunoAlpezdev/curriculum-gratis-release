import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { OG_IMAGE_ALT } from "@/lib/seo"

export const alt = OG_IMAGE_ALT
export const size = { width: 1200, height: 630 }
export const contentType = "image/jpeg"

/* Foto de la portada ya compuesta: ImageResponse no admite oklch ni webp. Se sirve
   desde aqui para no cambiar la URL /opengraph-image que ya circula compartida. */
export default async function OgImage() {
  const imagen = await readFile(join(process.cwd(), "public/inicio/compartir.jpg"))
  return new Response(new Uint8Array(imagen), { headers: { "Content-Type": contentType } })
}
