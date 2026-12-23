interface Option<T extends string> {
  id: T
  label: string
}

interface MultiSelectFieldProps<T extends string> {
  options: Option<T>[]
  selected: Set<T>
  onToggle: (id: T) => void
}

export function MultiSelectField<T extends string>({
  options,
  selected,
  onToggle,
}: MultiSelectFieldProps<T>) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => {
        const active = selected.has(o.id)
        return (
          <button
            key={o.id}
            type="button"
            onClick={() => onToggle(o.id)}
            aria-pressed={active}
            className={`rounded-full border min-h-10 px-4 py-1.5 text-[15px] font-medium transition-colors ${
              active
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border bg-card hover:border-primary/40'
            }`}
          >
            {o.label}
          </button>
        )
      })}
    </div>
  )
}
