import { useState } from 'react'
import { addDays, dateDiff } from '../lib/date-difference'
import { parseDate, toIso } from '../lib/dates'
import { Alert, Field, Input, NumField, num, Result } from './ui'

export default function DateDifference() {
  const [from, setFrom] = useState('2024-01-01')
  const [to, setTo] = useState('2024-03-15')
  const [days, setDays] = useState('30')
  const a = parseDate(from)
  const b = parseDate(to)
  const d = a && b ? dateDiff(a, b) : null
  const n = num(days)
  const addedDate = a && Number.isInteger(n) ? addDays(a, n) : null
  const added = addedDate && Number.isFinite(addedDate.getTime()) && addedDate.getUTCFullYear() >= 1 && addedDate.getUTCFullYear() <= 9999 ? toIso(addedDate) : null
  return (
    <div className="grid gap-6">
      <div className="grid gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="dd-from" label="Start date"><Input id="dd-from" type="date" value={from} onChange={(e) => setFrom(e.target.value)} /></Field>
          <Field id="dd-to" label="End date"><Input id="dd-to" type="date" value={to} onChange={(e) => setTo(e.target.value)} /></Field>
        </div>
        {!d ? <Alert variant="destructive">Enter both dates.</Alert> : (
          <div className="grid gap-3 sm:grid-cols-2">
            {d.reversed && <Alert className="sm:col-span-2">The start date is after the end date. Showing the gap in reverse.</Alert>}
            <Result label="Difference" value={`${d.years} years, ${d.months} months, ${d.days} days`} />
            <Result label="Total days" value={String(d.totalDays)} />
            <Result label="Weeks and days" value={`${d.totalWeeks} weeks, ${d.remainderDays} days`} />
          </div>
        )}
      </div>
      <div className="grid gap-4 border-t pt-4">
        <h3 className="font-semibold">Add or subtract days from the start date</h3>
        <NumField id="dd-days" label="Days (negative to subtract)" value={days} onChange={setDays} step="1" />
        {added ? <Result label="Resulting date" value={added} /> : <Alert variant="destructive">Enter a start date and a whole number of days that keeps the result between years 0001 and 9999.</Alert>}
      </div>
    </div>
  )
}
