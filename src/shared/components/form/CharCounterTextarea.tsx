import { Textarea } from '@/components/ui/textarea'

interface CharCounterTextareaProps {
  id?: string
  value: string
  onChange: (value: string) => void
  maxLength: number
  placeholder?: string
  rows?: number
}

export function CharCounterTextarea({
  id,
  value,
  onChange,
  maxLength,
  placeholder,
  rows = 3,
}: CharCounterTextareaProps) {
  return (
    <div>
      <Textarea
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value.slice(0, maxLength))}
        placeholder={placeholder}
        rows={rows}
      />
      <div className="font-mono-label mt-1 text-right text-[10.5px] text-muted-foreground">
        {value.length}/{maxLength}
      </div>
    </div>
  )
}
