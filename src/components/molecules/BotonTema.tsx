"use client"

import { MoonIcon, SunIcon } from "@phosphor-icons/react"
import { Button } from "@/components/atoms/Button"
import { cn } from "@/components/ui/cn"

/* Sin estado: el tema vive en la clase .dark de <html> y el CSS elige que mostrar,
   asi el servidor y el navegador pintan lo mismo. El editor usa useTema. */
function alternarTema() {
  const oscuro = document.documentElement.classList.toggle("dark")
  try {
    localStorage.setItem("tema", oscuro ? "oscuro" : "claro")
  } catch {
    // Sin almacenamiento el cambio dura hasta recargar.
  }
}

export function BotonTema({ conTexto = false, className }: { conTexto?: boolean; className?: string }) {
  return (
    <Button
      type="button"
      variant="plain"
      size={conTexto ? "none" : "icon"}
      onClick={alternarTema}
      aria-label={conTexto ? undefined : "Cambiar entre tema claro y oscuro"}
      className={cn(className)}
    >
      <MoonIcon size={20} className="dark:hidden" />
      <SunIcon size={20} className="hidden dark:block" />
      {conTexto && (
        <>
          <span className="dark:hidden">Usar tema oscuro</span>
          <span className="hidden dark:inline">Usar tema claro</span>
        </>
      )}
    </Button>
  )
}
