import { cva, type VariantProps } from "class-variance-authority"
import type { ComponentPropsWithoutRef, ElementType } from "react"
import { cn } from "@/components/ui/cn"

const textVariants = cva("", {
  variants: {
    variant: {
      pageTitle: "font-display text-[clamp(2.2rem,10vw,3.4rem)] font-bold leading-[1.02] tracking-[-.035em] text-balance text-text-main md:text-[clamp(3rem,4.8vw,4.4rem)]",
      sectionTitle: "font-display text-[clamp(1.9rem,8vw,2.5rem)] font-bold leading-[1.04] tracking-[-.03em] text-balance text-text-main md:text-5xl",
      panelTitle: "font-display text-2xl font-bold leading-tight tracking-[-.02em] text-text-main",
      cardTitle: "font-display text-xl font-bold leading-tight tracking-[-.02em] text-text-main",
      body: "text-base leading-7 text-text-muted",
      bodyLarge: "text-lg leading-8 text-pretty text-text-muted",
      label: "text-sm font-semibold text-text-main",
      eyebrow: "text-sm font-semibold text-action-strong",
      caption: "text-[13px] leading-snug text-text-muted",
      small: "text-sm text-text-muted",
      strong: "font-semibold text-text-main",
    },
  },
  defaultVariants: {
    variant: "body",
  },
})

type TextProps<T extends ElementType> = {
  as?: T
  className?: string
} & VariantProps<typeof textVariants> &
  Omit<ComponentPropsWithoutRef<T>, "as" | "className">

export function Text<T extends ElementType = "p">({
  as,
  variant,
  className,
  ...props
}: TextProps<T>) {
  const Component = as ?? "p"
  return <Component className={cn(textVariants({ variant }), className)} {...props} />
}

export { textVariants }
