import { useState } from 'react'
import { bmi, bmiCategory, ftInToM, healthyRangeKg, lbToKg } from '../lib/bmi'
import { Alert, Field, fmt, NativeSelect, NativeSelectOption, NumField, num, Result } from './ui'

export default function Bmi() {
  const [unit, setUnit] = useState<'metric' | 'imperial'>('metric')
  const [kg, setKg] = useState('70')
  const [cm, setCm] = useState('175')
  const [lb, setLb] = useState('154')
  const [ft, setFt] = useState('5')
  const [inch, setInch] = useState('9')
  const w = unit === 'metric' ? num(kg) : lbToKg(num(lb))
  const h = unit === 'metric' ? num(cm) / 100 : ftInToM(num(ft), num(inch) || 0)
  const v = bmi(w, h)
  const cat = bmiCategory(v)
  const range = Number.isNaN(v) ? null : healthyRangeKg(h)
  return (
    <div className="grid gap-4">
      <Field id="bmi-unit" label="Units">
        <NativeSelect id="bmi-unit" value={unit} onChange={(e) => setUnit(e.target.value as 'metric' | 'imperial')}>
          <NativeSelectOption value="metric">Metric (kg, cm)</NativeSelectOption>
          <NativeSelectOption value="imperial">Imperial (lb, ft, in)</NativeSelectOption>
        </NativeSelect>
      </Field>
      {unit === 'metric' ? (
        <div className="grid gap-4 sm:grid-cols-2">
          <NumField id="bmi-kg" label="Weight (kg)" value={kg} onChange={setKg} />
          <NumField id="bmi-cm" label="Height (cm)" value={cm} onChange={setCm} />
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-3">
          <NumField id="bmi-lb" label="Weight (lb)" value={lb} onChange={setLb} />
          <NumField id="bmi-ft" label="Height (ft)" value={ft} onChange={setFt} />
          <NumField id="bmi-in" label="Height (in)" value={inch} onChange={setInch} />
        </div>
      )}
      {Number.isNaN(v) || !cat || !range ? <Alert variant="destructive">Enter a weight and a height above zero.</Alert> : (
        <div className="grid gap-3 sm:grid-cols-3">
          <Result label="BMI" value={fmt(v, 1)} />
          <Result label="Category" value={cat} />
          <Result label="Healthy weight range" value={unit === 'metric' ? `${fmt(range.min, 1)} to ${fmt(range.max, 1)} kg` : `${fmt(range.min / 0.45359237, 1)} to ${fmt(range.max / 0.45359237, 1)} lb`} />
        </div>
      )}
      <p className="text-sm text-muted-foreground">BMI is a screening number for adults. It is not a diagnosis.</p>
    </div>
  )
}
