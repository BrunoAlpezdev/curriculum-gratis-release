import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/components/ui/cn"

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-[background-color,border-color,color,scale] duration-200 ease-suave active:scale-[.97] active:duration-75 motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        primary: "bg-action-primary text-action-primary-fg hover:bg-action-primary-hover focus-visible:outline-action-primary",
        secondary: "border border-border-subtle bg-panel text-text-main hover:bg-panel-muted focus-visible:outline-border-strong",
        /* Sobre foto o seccion oscura: hereda el color del texto. */
        outline: "shadow-[inset_0_0_0_1.5px_currentColor] hover:bg-white/10 focus-visible:outline-current",
        ghost: "text-text-muted hover:bg-panel-muted hover:text-text-main focus-visible:outline-border-strong",
        danger: "bg-danger text-action-primary-fg hover:bg-danger-hover focus-visible:outline-danger",
        menu: "w-full justify-start text-text-muted hover:bg-panel-muted hover:text-text-main focus-visible:outline-border-strong",
        segmented: "text-text-muted hover:bg-panel hover:text-text-main focus-visible:outline-border-strong",
        segmentedActive: "bg-action-primary text-action-primary-fg focus-visible:outline-action-primary",
        tab: "text-text-muted hover:text-text-main focus-visible:outline-border-strong",
        tabActive: "rounded-none border-b-2 border-action-primary text-action-strong focus-visible:outline-action-primary",
        choice: "border border-border-subtle bg-panel text-left text-text-main hover:border-border-strong focus-visible:outline-border-strong",
        choiceActive: "border border-action-primary bg-action-soft text-left text-text-main ring-1 ring-action-primary focus-visible:outline-action-primary",
        iconSubtle: "text-text-muted hover:bg-panel-muted hover:text-text-main focus-visible:outline-border-strong",
        plain: "focus-visible:outline-border-strong",
      },
      size: {
        none: "",
        xs: "h-9 px-3 text-sm",
        sm: "h-10 px-3.5 text-sm",
        md: "h-12 px-5 text-base",
        lg: "h-14 px-6 text-[17px]",
        icon: "h-10 w-10",
        iconSm: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
)

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  ref?: React.Ref<HTMLButtonElement>
}

export function Button({ className, variant, size, ref, ...props }: ButtonProps) {
  return (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
}
