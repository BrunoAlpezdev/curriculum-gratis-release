import { useId } from "react"
import { Text } from "@/components/atoms/Text"
import { cn } from "@/components/ui/cn"

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: string
}

export function Input({ label, error, className, id, ...props }: InputProps) {
  const autoId = useId()
  const inputId = id ?? autoId
  const errorId = `${inputId}-error`

  return (
    <div className="flex flex-col gap-1.5">
      <Text as="label" htmlFor={inputId} variant="label">
        {label}
      </Text>
      <input
        id={inputId}
        className={cn(
          "h-12 rounded-xl border border-border-strong/60 bg-panel px-3.5 text-base text-text-main placeholder:text-text-muted/70 transition-[border-color,box-shadow] focus:border-action-primary focus:ring-3 focus:ring-action-primary/20 focus:outline-none",
          error && "border-danger focus:border-danger focus:ring-danger/20",
          className,
        )}
        {...props}
        aria-invalid={error ? true : props["aria-invalid"]}
        aria-describedby={error ? errorId : props["aria-describedby"]}
      />
      {error && <Text id={errorId} variant="caption" className="text-danger">{error}</Text>}
    </div>
  )
}
