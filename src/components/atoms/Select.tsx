import { useId } from "react"
import { Text } from "@/components/atoms/Text"
import { cn } from "@/components/ui/cn"

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string
  opciones: { valor: string; etiqueta: string }[]
}

export function Select({
  label,
  opciones,
  className,
  id,
  ...props
}: SelectProps) {
  const autoId = useId()
  const selectId = id ?? autoId

  return (
    <div className="flex flex-col gap-1.5">
      <Text as="label" htmlFor={selectId} variant="label">
        {label}
      </Text>
      <select
        id={selectId}
        className={cn(
          "h-12 rounded-xl border border-border-strong/60 bg-panel px-3 text-base text-text-main transition-[border-color,box-shadow] focus:border-action-primary focus:ring-3 focus:ring-action-primary/20 focus:outline-none",
          className,
        )}
        {...props}
      >
        {opciones.map((o) => (
          <option key={o.valor} value={o.valor}>
            {o.etiqueta}
          </option>
        ))}
      </select>
    </div>
  )
}
