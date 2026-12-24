import { Alert, Input, Label, NativeSelect, NativeSelectOption } from '@chirag127/oriz-shell'
import type { ReactNode } from 'react'

export { Alert, Input, Label, NativeSelect, NativeSelectOption }

export function Field({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <div className="grid min-w-0 gap-1.5">
      <Label htmlFor={id}>{label}</Label>
      {children}
    </div>
  )
}

export function NumField({ id, label, value, onChange, step = 'any' }: { id: string; label: string; value: string; onChange: (v: string) => void; step?: string }) {
  return (
    <Field id={id} label={label}>
      <Input id={id} type="number" inputMode="decimal" step={step} value={value} onChange={(e) => onChange(e.target.value)} />
    </Field>
  )
}

export function Result({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0 rounded-lg border bg-muted/40 p-3">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="text-2xl font-semibold break-words" data-result>{value}</p>
    </div>
  )
}

export const num = (s: string): number => (s.trim() === '' ? Number.NaN : Number(s))
export const fmt = (n: number, digits = 4): string => (Number.isFinite(n) ? String(Number(n.toFixed(digits))) : '-')
