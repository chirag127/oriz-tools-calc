import { useState } from 'react'
import { dairyProfit } from '../lib/dairy-profit'
import { Alert, fmt, NumField, num, Result } from './ui'

export default function DairyProfit() {
  const [v, setV] = useState({ animals: '5', milk: '10', days: '300', price: '40', feed: '150', other: '30', yearly: '1500' })
  const set = (k: keyof typeof v) => (s: string) => setV((p) => ({ ...p, [k]: s }))
  const r = dairyProfit({ animals: num(v.animals), milkPerDay: num(v.milk), milkingDays: num(v.days), pricePerLitre: num(v.price), feedPerDay: num(v.feed), otherPerDay: num(v.other), yearlyPerAnimal: num(v.yearly) })
  const ok = Number.isFinite(r.profit)
  return (
    <div className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <NumField id="dp-a" label="Milking animals" value={v.animals} onChange={set('animals')} />
        <NumField id="dp-m" label="Milk per animal per day (litres)" value={v.milk} onChange={set('milk')} />
        <NumField id="dp-d" label="Milking days per year (0 to 365)" value={v.days} onChange={set('days')} />
        <NumField id="dp-p" label="Milk price per litre" value={v.price} onChange={set('price')} />
        <NumField id="dp-f" label="Feed cost per animal per day" value={v.feed} onChange={set('feed')} />
        <NumField id="dp-o" label="Other cost per animal per day" value={v.other} onChange={set('other')} />
        <NumField id="dp-y" label="Yearly cost per animal (vet, insurance)" value={v.yearly} onChange={set('yearly')} />
      </div>
      <p className="text-sm text-muted-foreground">The default numbers are only examples. Replace them with your own.</p>
      {!ok ? <Alert variant="destructive">Enter at least one animal and numbers of zero or more. Milking days cannot pass 365.</Alert> : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <Result label="Milk per year (litres)" value={fmt(r.litresPerYear, 0)} />
          <Result label="Revenue per year" value={fmt(r.revenue, 0)} />
          <Result label="Cost per year" value={fmt(r.cost, 0)} />
          <Result label="Profit per year" value={fmt(r.profit, 0)} />
          <Result label="Profit per month" value={fmt(r.profitPerMonth, 0)} />
          <Result label="Margin" value={Number.isFinite(r.marginPercent) ? `${fmt(r.marginPercent, 1)} %` : '-'} />
          <Result label="Cost per litre (break-even price)" value={fmt(r.costPerLitre, 2)} />
          <Result label="Profit per animal per day" value={fmt(r.profitPerAnimalPerDay, 2)} />
        </div>
      )}
    </div>
  )
}
