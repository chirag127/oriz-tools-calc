import { addDays } from './date-difference'
import { daysInMonth } from './dates'

export type Species = 'cattle' | 'goat' | 'layer' | 'broiler'
export const SPECIES_LABEL: Record<Species, string> = {
  cattle: 'Cattle',
  goat: 'Goat',
  layer: 'Poultry (layer)',
  broiler: 'Poultry (broiler)',
}

export interface Age {
  n: number
  unit: 'day' | 'week' | 'month' | 'year'
}

export interface VaccineRule {
  id: string
  species: Species
  disease: string
  /** Label for the first dose, e.g. "Lasota booster". */
  label: string
  /** Age at the first dose. Null when no official figure was found. */
  first: Age | null
  /** Latest age in the official range, when the source gives a range. */
  firstMax: Age | null
  /** Days from the first dose to the booster. Null when no booster is listed. */
  boosterAfterDays: number | null
  boosterAfterMaxDays: number | null
  /** Days from the last dose to the next repeat. Null when no repeat is listed. */
  repeatAfterDays: number | null
  note: string
  sourceIds: string[]
  /** True when every figure was read from the document. False when part was seen only in a search summary. */
  confirmed: boolean
}

const m = (n: number): Age => ({ n, unit: 'month' })
const d = (n: number): Age => ({ n, unit: 'day' })
const w = (n: number): Age => ({ n, unit: 'week' })

const base = { firstMax: null, boosterAfterDays: null, boosterAfterMaxDays: null, repeatAfterDays: null } as const

export const RULES: VaccineRule[] = [
  // Cattle
  {
    ...base, id: 'cattle-fmd', species: 'cattle', disease: 'Foot and mouth disease (FMD)', label: 'FMD', first: m(4), firstMax: m(5), repeatAfterDays: 183,
    note: 'DAHD NADCP lists primary vaccination of calves at 4 to 5 months and mass vaccination every 6 months. The Meghalaya schedule gives 4 months, a booster 9 months later, then yearly.',
    sourceIds: ['nadcp', 'megh'], confirmed: false,
  },
  {
    ...base, id: 'cattle-hsbq', species: 'cattle', disease: 'Haemorrhagic septicaemia and black quarter (HS and BQ)', label: 'HS and BQ combined vaccine', first: m(6), repeatAfterDays: 365,
    note: 'Primary vaccination at 6 months of age or above, then yearly. Some local schedules start earlier, so ask your local veterinarian.',
    sourceIds: ['megh'], confirmed: true,
  },
  {
    ...base, id: 'cattle-brucella', species: 'cattle', disease: 'Brucellosis (female calves only)', label: 'Brucellosis', first: m(4), firstMax: m(8),
    note: 'Once in a lifetime for female calves aged 4 to 8 months. No routine booster is listed.',
    sourceIds: ['nadcp'], confirmed: false,
  },
  {
    ...base, id: 'cattle-theileria', species: 'cattle', disease: 'Theileriosis', label: 'Theileriosis', first: null,
    note: 'No age or interval was found in the official sources used. Ask your local veterinarian.',
    sourceIds: [], confirmed: false,
  },
  // Goat
  {
    ...base, id: 'goat-ppr', species: 'goat', disease: 'Peste des petits ruminants (PPR)', label: 'PPR', first: m(3), repeatAfterDays: 1095,
    note: 'No booster. Repeat after 3 years.',
    sourceIds: ['ivri'], confirmed: true,
  },
  {
    ...base, id: 'goat-fmd', species: 'goat', disease: 'Foot and mouth disease (FMD)', label: 'FMD', first: m(3), boosterAfterDays: 21, boosterAfterMaxDays: 28, repeatAfterDays: 182,
    note: 'Booster 3 to 4 weeks after the first dose. The IVRI table lists a repeat every 6 to 12 months. DAHD NADCP lists mass vaccination every 6 months.',
    sourceIds: ['ivri', 'nadcp'], confirmed: false,
  },
  {
    ...base, id: 'goat-pox', species: 'goat', disease: 'Goat pox', label: 'Goat pox', first: m(3), firstMax: m(5), boosterAfterDays: 21, boosterAfterMaxDays: 28, repeatAfterDays: 365,
    note: 'Booster 3 to 4 weeks after the first dose, then yearly. Give goat pox vaccine only to goats.',
    sourceIds: ['ivri'], confirmed: true,
  },
  {
    ...base, id: 'goat-et', species: 'goat', disease: 'Enterotoxaemia (ET)', label: 'Enterotoxaemia', first: m(3), firstMax: m(5), boosterAfterDays: 21, boosterAfterMaxDays: 28, repeatAfterDays: 365,
    note: 'Booster 3 to 4 weeks after the first dose. IVRI also advises a yearly dose before the monsoon.',
    sourceIds: ['ivri'], confirmed: true,
  },
  {
    ...base, id: 'goat-hs', species: 'goat', disease: 'Haemorrhagic septicaemia (HS)', label: 'HS', first: m(3), firstMax: m(5), boosterAfterDays: 21, boosterAfterMaxDays: 28,
    note: 'Booster 3 to 4 weeks after the first dose. No repeat interval was read from the IVRI table.',
    sourceIds: ['ivri'], confirmed: false,
  },
  // Layers
  { ...base, id: 'layer-marek', species: 'layer', disease: "Marek's disease", label: "Marek's", first: null, note: 'No official age was read in the sources used. It is usually given at the hatchery, so ask your hatchery.', sourceIds: [], confirmed: false },
  { ...base, id: 'layer-lasota-1', species: 'layer', disease: 'Ranikhet (Newcastle) disease', label: 'Lasota dose 1', first: d(5), firstMax: d(7), note: 'Eye drop or nasal route.', sourceIds: ['megh'], confirmed: true },
  { ...base, id: 'layer-ibd-1', species: 'layer', disease: 'Infectious bursal disease (Gumboro, IBD)', label: 'IBD dose 1', first: d(14), firstMax: d(16), note: 'Eye drop or drinking water.', sourceIds: ['megh'], confirmed: true },
  { ...base, id: 'layer-ibd-2', species: 'layer', disease: 'Infectious bursal disease (Gumboro, IBD)', label: 'IBD booster', first: d(24), firstMax: d(26), note: 'Drinking water.', sourceIds: ['megh'], confirmed: true },
  { ...base, id: 'layer-lasota-2', species: 'layer', disease: 'Ranikhet (Newcastle) disease', label: 'Lasota booster', first: d(30), note: 'Drinking water.', sourceIds: ['megh'], confirmed: true },
  { ...base, id: 'layer-pox', species: 'layer', disease: 'Fowl pox', label: 'Fowl pox', first: w(7), note: '0.2 ml, intramuscular.', sourceIds: ['megh'], confirmed: true },
  { ...base, id: 'layer-r2b', species: 'layer', disease: 'Ranikhet (Newcastle) disease', label: 'R2B', first: w(10), note: '0.5 ml, intramuscular.', sourceIds: ['megh'], confirmed: true },
  { ...base, id: 'layer-lasota-3', species: 'layer', disease: 'Ranikhet (Newcastle) disease', label: 'Lasota (17th week)', first: w(17), note: 'Listed at the 17th week in the layer schedule.', sourceIds: ['megh'], confirmed: true },
  // Broilers
  { ...base, id: 'broiler-marek', species: 'broiler', disease: "Marek's disease", label: "Marek's", first: null, note: 'No official age was read in the sources used. Ask your hatchery.', sourceIds: [], confirmed: false },
  { ...base, id: 'broiler-lasota-1', species: 'broiler', disease: 'Ranikhet (Newcastle) disease', label: 'Lasota dose 1', first: d(3), firstMax: d(5), note: 'Eye drop or nasal route.', sourceIds: ['megh'], confirmed: true },
  { ...base, id: 'broiler-ibd-1', species: 'broiler', disease: 'Infectious bursal disease (Gumboro, IBD)', label: 'IBD dose 1', first: d(7), firstMax: d(9), note: 'Eye drop or drinking water.', sourceIds: ['megh'], confirmed: true },
  { ...base, id: 'broiler-ibd-2', species: 'broiler', disease: 'Infectious bursal disease (Gumboro, IBD)', label: 'IBD booster', first: d(16), firstMax: d(18), note: 'Drinking water.', sourceIds: ['megh'], confirmed: true },
  { ...base, id: 'broiler-lasota-2', species: 'broiler', disease: 'Ranikhet (Newcastle) disease', label: 'Lasota booster', first: d(24), firstMax: d(26), note: 'Drinking water.', sourceIds: ['megh'], confirmed: true },
  { ...base, id: 'broiler-pox', species: 'broiler', disease: 'Fowl pox', label: 'Fowl pox', first: null, note: 'The broiler schedule used does not list fowl pox.', sourceIds: ['megh'], confirmed: false },
]

/** Add an age to a date. Months and years use the calendar and clamp to the month end. */
export function addAge(date: Date, age: Age): Date {
  if (age.unit === 'day') return addDays(date, age.n)
  if (age.unit === 'week') return addDays(date, age.n * 7)
  const months = age.unit === 'year' ? age.n * 12 : age.n
  const target = date.getUTCMonth() + months
  const first = new Date(Date.UTC(date.getUTCFullYear(), target, 1))
  const day = Math.min(date.getUTCDate(), daysInMonth(first.getUTCFullYear(), first.getUTCMonth()))
  return new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth(), day))
}

export type EventKind = 'first' | 'booster' | 'repeat'

export interface ScheduleEvent {
  ruleId: string
  disease: string
  label: string
  kind: EventKind
  date: Date
  /** Latest date in the official window, or null when the source gives one date. */
  latest: Date | null
  note: string
  sourceIds: string[]
  confirmed: boolean
}

export interface Schedule {
  events: ScheduleEvent[]
  /** Rules with no official figure. Shown as "not found". */
  unknown: VaccineRule[]
}

export function buildSchedule(species: Species, birth: Date): Schedule {
  const rules = RULES.filter((r) => r.species === species)
  const events: ScheduleEvent[] = []
  const unknown: VaccineRule[] = []
  for (const r of rules) {
    if (!r.first) {
      unknown.push(r)
      continue
    }
    const common = { ruleId: r.id, disease: r.disease, note: r.note, sourceIds: r.sourceIds, confirmed: r.confirmed }
    const first = addAge(birth, r.first)
    events.push({ ...common, label: r.label, kind: 'first', date: first, latest: r.firstMax ? addAge(birth, r.firstMax) : null })
    let last = first
    if (r.boosterAfterDays !== null) {
      last = addDays(first, r.boosterAfterDays)
      events.push({ ...common, label: `${r.label} booster`, kind: 'booster', date: last, latest: r.boosterAfterMaxDays !== null ? addDays(first, r.boosterAfterMaxDays) : null })
    }
    if (r.repeatAfterDays !== null) {
      events.push({ ...common, label: `${r.label} repeat`, kind: 'repeat', date: addDays(last, r.repeatAfterDays), latest: null })
    }
  }
  events.sort((a, b) => a.date.getTime() - b.date.getTime() || a.label.localeCompare(b.label))
  return { events, unknown }
}

export type Status = 'overdue' | 'due-soon' | 'upcoming'

/** Overdue when the whole window has passed. Due soon when it starts within `soonDays`. */
export function statusOf(e: ScheduleEvent, asOf: Date, soonDays = 14): Status {
  const end = e.latest ?? e.date
  if (end.getTime() < asOf.getTime()) return 'overdue'
  if (e.date.getTime() - asOf.getTime() <= soonDays * 86_400_000) return 'due-soon'
  return 'upcoming'
}
