import { useState } from 'react'
import { addPercent, percentChange, percentOf, subtractPercent, whatPercent } from '../lib/percentage'
import { Alert, fmt, NativeSelect, NativeSelectOption, NumField, num, Field, Result } from './ui'

type Mode = 'of' | 'what' | 'change' | 'add' | 'sub'
const MODES: { id: Mode; label: string; a: string; b: string }[] = [
  { id: 'of', label: 'What is X% of Y?', a: 'Percent (X)', b: 'Number (Y)' },
  { id: 'what', label: 'X is what percent of Y?', a: 'Part (X)', b: 'Whole (Y)' },
  { id: 'change', label: 'Percent change from X to Y', a: 'From (X)', b: 'To (Y)' },
  { id: 'add', label: 'Add X% to Y', a: 'Percent (X)', b: 'Number (Y)' },
  { id: 'sub', label: 'Subtract X% from Y', a: 'Percent (X)', b: 'Number (Y)' },
]

export default function Percentage() {
  const [mode, setMode] = useState<Mode>('of')
  const [a, setA] = useState('20')
  const [b, setB] = useState('150')
  const m = MODES.find((x) => x.id === mode) as (typeof MODES)[number]
  const x = num(a)
  const y = num(b)
  let result = Number.NaN
  let suffix = ''
  if (mode === 'of') result = percentOf(x, y)
  else if (mode === 'what') [result, suffix] = [whatPercent(x, y), '%']
  else if (mode === 'change') [result, suffix] = [percentChange(x, y), '%']
  else if (mode === 'add') result = addPercent(y, x)
  else result = subtractPercent(y, x)
  const bad = Number.isNaN(x) || Number.isNaN(y)
  return (
    <div className="grid gap-4">
      <Field id="pc-mode" label="Question">
        <NativeSelect id="pc-mode" value={mode} onChange={(e) => setMode(e.target.value as Mode)}>
          {MODES.map((o) => (
            <NativeSelectOption key={o.id} value={o.id}>{o.label}</NativeSelectOption>
          ))}
        </NativeSelect>
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <NumField id="pc-a" label={m.a} value={a} onChange={setA} />
        <NumField id="pc-b" label={m.b} value={b} onChange={setB} />
      </div>
      {bad ? <Alert variant="destructive">Enter both numbers.</Alert> : Number.isNaN(result) ? <Alert variant="destructive">This cannot be worked out when the second number is zero (or the starting value is zero).</Alert> : <Result label="Answer" value={`${fmt(result)}${suffix}`} />}
    </div>
  )
}
