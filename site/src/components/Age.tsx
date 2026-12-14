import { useState } from 'react'
import { calcAge } from '../lib/age'
import { parseDate, toIso, todayUtc } from '../lib/dates'
import { Alert, Field, Input, Result } from './ui'

export default function Age() {
  const [birth, setBirth] = useState('1990-05-15')
  const [asOf, setAsOf] = useState(() => toIso(todayUtc()))
  const b = parseDate(birth)
  const a = parseDate(asOf)
  const r = b && a ? calcAge(b, a) : null
  return (
    <div className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="age-birth" label="Date of birth"><Input id="age-birth" type="date" value={birth} onChange={(e) => setBirth(e.target.value)} /></Field>
        <Field id="age-asof" label="Age on"><Input id="age-asof" type="date" value={asOf} onChange={(e) => setAsOf(e.target.value)} /></Field>
      </div>
      {!b || !a ? <Alert variant="destructive">Enter both dates.</Alert> : !r ? <Alert variant="destructive">The birth date must be on or before the as-of date.</Alert> : (
        <div className="grid gap-3 sm:grid-cols-2">
          <Result label="Age" value={`${r.years} years, ${r.months} months, ${r.days} days`} />
          <Result label="Next birthday" value={r.daysToNextBirthday === 0 ? 'Today' : `in ${r.daysToNextBirthday} days`} />
          <Result label="Total months" value={String(r.totalMonths)} />
          <Result label="Total weeks" value={String(r.totalWeeks)} />
          <Result label="Total days" value={String(r.totalDays)} />
        </div>
      )}
    </div>
  )
}
