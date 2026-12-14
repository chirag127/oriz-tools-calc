import { useState } from 'react'
import { type EfficiencyUnit, tripCost } from '../lib/fuel-cost'
import { Alert, Field, fmt, NativeSelect, NativeSelectOption, NumField, num, Result } from './ui'

export default function FuelCost() {
  const [distance, setDistance] = useState('200')
  const [eff, setEff] = useState('20')
  const [unit, setUnit] = useState<EfficiencyUnit>('kmpl')
  const [price, setPrice] = useState('100')
  const [round, setRound] = useState(false)
  const t = tripCost(num(distance), num(eff), unit, num(price), round)
  const ok = Number.isFinite(t.cost) && num(distance) >= 0 && num(price) >= 0
  return (
    <div className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <NumField id="fc-d" label="Distance (km)" value={distance} onChange={setDistance} />
        <NumField id="fc-p" label="Fuel price per litre" value={price} onChange={setPrice} />
        <NumField id="fc-e" label="Mileage" value={eff} onChange={setEff} />
        <Field id="fc-u" label="Mileage unit">
          <NativeSelect id="fc-u" value={unit} onChange={(e) => setUnit(e.target.value as EfficiencyUnit)}>
            <NativeSelectOption value="kmpl">km per litre</NativeSelectOption>
            <NativeSelectOption value="l100">litres per 100 km</NativeSelectOption>
          </NativeSelect>
        </Field>
      </div>
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={round} onChange={(e) => setRound(e.target.checked)} /> Round trip (double the distance)</label>
      {!ok ? <Alert variant="destructive">Enter a distance, a mileage above zero and a price.</Alert> : (
        <div className="grid gap-3 sm:grid-cols-3">
          <Result label="Fuel needed" value={`${fmt(t.litres, 2)} L`} />
          <Result label="Trip cost" value={fmt(t.cost, 2)} />
          <Result label="Cost per km" value={fmt(t.costPerKm, 2)} />
        </div>
      )}
    </div>
  )
}
