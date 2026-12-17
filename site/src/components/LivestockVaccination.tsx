import { useEffect, useState } from 'react'
import { parseDate, toIso, todayUtc } from '../lib/dates'
import { buildSchedule, SPECIES_LABEL, type Species, statusOf } from '../lib/livestock-vaccination'
import { Alert, Field, Input, NativeSelect, NativeSelectOption } from './ui'
import SourceList from './SourceList'

const STATUS_TEXT = { overdue: 'Window passed', 'due-soon': 'Due soon', upcoming: 'Upcoming' } as const

export default function LivestockVaccination() {
  const [species, setSpecies] = useState<Species>('cattle')
  const [birth, setBirth] = useState('2026-01-01')
  const [asOf, setAsOf] = useState('')
  useEffect(() => setAsOf(toIso(todayUtc())), [])
  const b = parseDate(birth)
  const a = parseDate(asOf)
  const sched = b ? buildSchedule(species, b) : null
  const ids = sched ? [...sched.events.flatMap((e) => e.sourceIds), ...sched.unknown.flatMap((r) => r.sourceIds)] : []
  const birthLabel = species === 'cattle' || species === 'goat' ? 'Date of birth of the animal' : 'Hatch date of the flock'
  return (
    <div className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-3">
        <Field id="lv-s" label="Animal">
          <NativeSelect id="lv-s" value={species} onChange={(e) => setSpecies(e.target.value as Species)}>
            {(Object.keys(SPECIES_LABEL) as Species[]).map((k) => <NativeSelectOption key={k} value={k}>{SPECIES_LABEL[k]}</NativeSelectOption>)}
          </NativeSelect>
        </Field>
        <Field id="lv-b" label={birthLabel}><Input id="lv-b" type="date" value={birth} onChange={(e) => setBirth(e.target.value)} /></Field>
        <Field id="lv-a" label="Check as of"><Input id="lv-a" type="date" value={asOf} onChange={(e) => setAsOf(e.target.value)} /></Field>
      </div>
      {!sched ? <Alert variant="destructive">Enter a valid date of birth.</Alert> : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">Vaccination calendar</caption>
            <thead><tr className="border-b"><th className="py-2 pr-3">Date</th><th className="py-2 pr-3">Vaccine</th><th className="py-2 pr-3">Disease</th><th className="py-2 pr-3">Status</th><th className="py-2">Note</th></tr></thead>
            <tbody>
              {sched.events.map((e) => (
                <tr key={`${e.ruleId}-${e.kind}`} className="border-b align-top" data-event>
                  <td className="py-2 pr-3 whitespace-nowrap">{toIso(e.date)}{e.latest ? ` to ${toIso(e.latest)}` : ''}</td>
                  <td className="py-2 pr-3">{e.label}</td>
                  <td className="py-2 pr-3">{e.disease}</td>
                  <td className="py-2 pr-3 whitespace-nowrap">{a ? STATUS_TEXT[statusOf(e, a)] : '-'}</td>
                  <td className="py-2">{e.note}{e.confirmed ? '' : ' (partly unconfirmed)'}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {sched.unknown.length > 0 && (
            <ul className="mt-3 list-disc pl-5 text-sm">
              {sched.unknown.map((r) => <li key={r.id}><strong>{r.disease}:</strong> not found. {r.note}</li>)}
            </ul>
          )}
        </div>
      )}
      <SourceList ids={ids.length ? ids : ['ivri']} />
    </div>
  )
}
