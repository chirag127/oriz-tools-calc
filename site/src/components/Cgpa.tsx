import { useState } from 'react'
import { CBSE_MULTIPLIER, cgpaToPercent, percentToCgpa, type Semester, weightedCgpa } from '../lib/cgpa'
import { Button } from '@chirag127/oriz-shell'
import { Alert, Field, fmt, Input, NativeSelect, NativeSelectOption, NumField, num, Result } from './ui'

type Mode = 'c2p' | 'p2c' | 'weighted'

export default function Cgpa() {
  const [mode, setMode] = useState<Mode>('c2p')
  const [mult, setMult] = useState(String(CBSE_MULTIPLIER))
  const [cgpa, setCgpa] = useState('8.4')
  const [pct, setPct] = useState('79.8')
  const [sems, setSems] = useState<{ gpa: string; credits: string }[]>([{ gpa: '8', credits: '20' }, { gpa: '9', credits: '24' }])
  const m = num(mult)
  const list: Semester[] = sems.map((s) => ({ gpa: num(s.gpa), credits: num(s.credits) }))
  const update = (i: number, key: 'gpa' | 'credits', v: string) => setSems((s) => s.map((x, j) => (j === i ? { ...x, [key]: v } : x)))
  const weighted = weightedCgpa(list)
  return (
    <div className="grid gap-4">
      <Field id="cg-mode" label="Mode">
        <NativeSelect id="cg-mode" value={mode} onChange={(e) => setMode(e.target.value as Mode)}>
          <NativeSelectOption value="c2p">CGPA to percentage</NativeSelectOption>
          <NativeSelectOption value="p2c">Percentage to CGPA</NativeSelectOption>
          <NativeSelectOption value="weighted">Credit-weighted CGPA</NativeSelectOption>
        </NativeSelect>
      </Field>
      {mode !== 'weighted' && (
        <div className="grid gap-4 sm:grid-cols-2">
          {mode === 'c2p' ? <NumField id="cg-cgpa" label="CGPA" value={cgpa} onChange={setCgpa} /> : <NumField id="cg-pct" label="Percentage" value={pct} onChange={setPct} />}
          <NumField id="cg-mult" label="Multiplier (CBSE is 9.5)" value={mult} onChange={setMult} />
        </div>
      )}
      {mode === 'c2p' && (Number.isNaN(num(cgpa)) || Number.isNaN(m) ? <Alert variant="destructive">Enter a CGPA and a multiplier.</Alert> : <Result label="Percentage" value={`${fmt(cgpaToPercent(num(cgpa), m), 2)}%`} />)}
      {mode === 'p2c' && (Number.isNaN(num(pct)) || !(m > 0) ? <Alert variant="destructive">Enter a percentage and a multiplier above zero.</Alert> : <Result label="CGPA" value={fmt(percentToCgpa(num(pct), m), 2)} />)}
      {mode === 'weighted' && (
        <div className="grid gap-3">
          {sems.map((s, i) => (
            <div key={`sem-${i}`} className="grid grid-cols-[1fr_1fr_auto] items-end gap-3">
              <Field id={`cg-gpa-${i}`} label={`Semester ${i + 1} GPA`}><Input id={`cg-gpa-${i}`} type="number" step="any" value={s.gpa} onChange={(e) => update(i, 'gpa', e.target.value)} /></Field>
              <Field id={`cg-cr-${i}`} label="Credits"><Input id={`cg-cr-${i}`} type="number" step="any" value={s.credits} onChange={(e) => update(i, 'credits', e.target.value)} /></Field>
              <Button type="button" variant="outline" onClick={() => setSems((x) => x.filter((_, j) => j !== i))} aria-label={`Remove semester ${i + 1}`}>Remove</Button>
            </div>
          ))}
          <div><Button type="button" variant="outline" onClick={() => setSems((x) => [...x, { gpa: '', credits: '' }])}>Add semester</Button></div>
          {Number.isNaN(weighted) ? <Alert variant="destructive">Add at least one semester with credits above zero.</Alert> : <Result label="Weighted CGPA" value={fmt(weighted, 2)} />}
        </div>
      )}
    </div>
  )
}
