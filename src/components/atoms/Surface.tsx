import { cva, type VariantProps } from "class-variance-authority"
import type { ComponentPropsWithoutRef, ElementType } from "react"
import { cn } from "@/components/ui/cn"

const surfaceVariants = cva("", {
  variants: {
    variant: {
      page: "bg-app-bg text-text-main",
      panel: "rounded-3xl border border-border-subtle bg-panel",
      panelMuted: "rounded-2xl border border-border-subtle bg-panel-muted",
      card: "rounded-3xl border border-border-subtle bg-panel",
      interactiveCard: "rounded-3xl border border-border-subtle bg-panel transition-[border-color,scale] duration-200 ease-suave hover:border-text-main active:scale-[.98]",
      toolbar: "border-b border-border-subtle bg-panel",
      strip: "border-b border-border-subtle bg-panel",
      stripMuted: "border-b border-border-subtle bg-panel-muted",
      hero: "bg-panel-muted",
      notice: "rounded-xl border border-action-primary/30 bg-action-soft text-text-main",
      popover: "rounded-2xl border border-border-subtle bg-panel shadow-xl",
      /* Hoja inferior en celular, modal centrado desde md. */
      dialogo: "w-full overflow-hidden rounded-t-3xl bg-panel shadow-2xl md:rounded-3xl",
      preview: "bg-panel-muted",
    },
  },
  defaultVariants: {
    variant: "panel",
  },
})

type SurfaceProps<T extends ElementType> = {
  as?: T
  className?: string
} & VariantProps<typeof surfaceVariants> &
  Omit<ComponentPropsWithoutRef<T>, "as" | "className">

export function Surface<T extends ElementType = "div">({
  as,
  variant,
  className,
  ...props
}: SurfaceProps<T>) {
  const Component = as ?? "div"
  return <Component className={cn(surfaceVariants({ variant }), className)} {...props} />
}

export { surfaceVariants }
