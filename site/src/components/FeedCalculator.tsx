import { useState } from 'react'
import { FEED_STANDARDS, type FeedSpecies, feedPlan } from '../lib/feed-calculator'
import { Alert, Field, fmt, NativeSelect, NativeSelectOption, NumField, num, Result } from './ui'
import SourceList from './SourceList'

const range = (r: [number, number], d = 1) => (r[0] === r[1] ? fmt(r[0], d) : `${fmt(r[0], d)} to ${fmt(r[1], d)}`)

export default function FeedCalculator() {
  const [species, setSpecies] = useState<FeedSpecies>('cow')
  const [weight, setWeight] = useState('400')
  const [milk, setMilk] = useState('10')
  const [pc, setPc] = useState('')
  const [pg, setPg] = useState('')
  const [pd, setPd] = useState('')
  const std = FEED_STANDARDS[species]
  const prices = { concentrate: num(pc), green: num(pg), dry: num(pd) }
  const plan = feedPlan(species, num(weight), num(milk), prices)
  return (
    <div className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-3">
        <Field id="fd-s" label="Animal">
          <NativeSelect id="fd-s" value={species} onChange={(e) => setSpecies(e.target.value as FeedSpecies)}>
            {(Object.keys(FEED_STANDARDS) as FeedSpecies[]).map((k) => <NativeSelectOption key={k} value={k}>{FEED_STANDARDS[k].label}</NativeSelectOption>)}
          </NativeSelect>
        </Field>
        <NumField id="fd-w" label="Body weight (kg)" value={weight} onChange={setWeight} />
        <NumField id="fd-m" label="Milk per day (litres)" value={milk} onChange={setMilk} />
        <NumField id="fd-pc" label="Concentrate price per kg (optional)" value={pc} onChange={setPc} />
        <NumField id="fd-pg" label="Green fodder price per kg (optional)" value={pg} onChange={setPg} />
        <NumField id="fd-pd" label="Dry fodder price per kg (optional)" value={pd} onChange={setPd} />
      </div>
      {!std.maintenanceConcentrateKg ? (
        <Alert>No official daily feed figure was found for this animal in the sources used, so no number is shown. Ask your local veterinarian or the state animal husbandry department.</Alert>
      ) : !plan ? <Alert variant="destructive">Enter a body weight above zero and milk of zero or more.</Alert> : (
        <>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Result label="Concentrate (kg per day)" value={range(plan.concentrateKg, 2)} />
            <Result label="Green fodder (kg per day)" value={range(plan.greenFodderKg, 0)} />
            <Result label="Dry fodder (kg per day)" value={fmt(plan.dryFodderKg, 0)} />
            <Result label="Dry matter intake (kg per day)" value={range(plan.dryMatterIntakeKg, 1)} />
          </div>
          {plan.costPerDay && <div className="grid gap-3 sm:grid-cols-2">
            <Result label="Feed cost per day" value={range(plan.costPerDay, 2)} />
            <Result label="Feed cost per litre" value={plan.costPerLitre ? range(plan.costPerLitre, 2) : '-'} />
          </div>}
          <p className="text-sm text-muted-foreground">Maintenance concentrate is scaled from the {std.referenceWeightKg} kg reference animal in proportion to body weight. That scaling is our assumption, not an NDDB rule.</p>
        </>
      )}
      <SourceList ids={std.sourceIds.length ? std.sourceIds : ['nddbFeed']} />
    </div>
  )
}
