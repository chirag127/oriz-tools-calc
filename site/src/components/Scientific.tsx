import { useState } from 'react'
import { type AngleMode, CalcError, evaluate, formatResult } from '../lib/scientific'
import { Button } from '@chirag127/oriz-shell'
import { Alert, Field, Input } from './ui'

const KEYS = ['sin(', 'cos(', 'tan(', 'ln(', 'log(', 'sqrt(', '^', '!', '%', 'pi', 'e', '(', ')', '7', '8', '9', '/', '4', '5', '6', '*', '1', '2', '3', '-', '0', '.', '+']

export default function Scientific() {
  const [expr, setExpr] = useState('sin(30)+2^3')
  const [mode, setMode] = useState<AngleMode>('deg')
  const [history, setHistory] = useState<{ expr: string; out: string }[]>([])
  let out = ''
  let error = ''
  try {
    out = formatResult(evaluate(expr, mode))
  } catch (e) {
    error = e instanceof CalcError ? e.message : 'Cannot calculate'
  }
  const commit = () => {
    if (out) setHistory((h) => [{ expr, out }, ...h].slice(0, 10))
  }
  return (
    <div className="grid gap-4">
      <Field id="sci-expr" label="Expression">
        <Input id="sci-expr" value={expr} onChange={(e) => setExpr(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && commit()} className="font-mono" autoComplete="off" spellCheck={false} />
      </Field>
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" variant={mode === 'deg' ? 'default' : 'outline'} size="sm" aria-pressed={mode === 'deg'} onClick={() => setMode('deg')}>Degrees</Button>
        <Button type="button" variant={mode === 'rad' ? 'default' : 'outline'} size="sm" aria-pressed={mode === 'rad'} onClick={() => setMode('rad')}>Radians</Button>
        <Button type="button" variant="outline" size="sm" onClick={() => setExpr('')}>Clear</Button>
        <Button type="button" variant="outline" size="sm" onClick={() => setExpr((s) => s.slice(0, -1))}>Backspace</Button>
        <Button type="button" size="sm" onClick={commit} disabled={!out}>Save to history</Button>
      </div>
      <div className="grid grid-cols-5 gap-2 sm:grid-cols-7">
        {KEYS.map((k) => (
          <Button key={k} type="button" variant="outline" onClick={() => setExpr((s) => s + k)}>{k}</Button>
        ))}
      </div>
      {error ? <Alert variant="destructive">{error}</Alert> : <p className="text-3xl font-semibold break-words" data-result>= {out}</p>}
      {history.length > 0 && (
        <ul className="grid gap-1 text-sm">
          {history.map((h, i) => (
            <li key={`${h.expr}-${i}`} className="font-mono text-muted-foreground">{h.expr} = {h.out}</li>
          ))}
        </ul>
      )}
    </div>
  )
}
