import { daysInMonth, totalDaysBetween, type Ymd, ymdBetween } from './dates'

export interface AgeResult extends Ymd {
  totalDays: number
  totalMonths: number
  totalWeeks: number
  daysToNextBirthday: number
}

/** Age of someone born on `birth` as of `asOf`. Returns null when birth is after asOf. */
export function calcAge(birth: Date, asOf: Date): AgeResult | null {
  if (birth.getTime() > asOf.getTime()) return null
  const ymd = ymdBetween(birth, asOf)
  const totalDays = totalDaysBetween(birth, asOf)
  return {
    ...ymd,
    totalDays,
    totalMonths: ymd.years * 12 + ymd.months,
    totalWeeks: Math.floor(totalDays / 7),
    daysToNextBirthday: daysToNextBirthday(birth, asOf),
  }
}

export function daysToNextBirthday(birth: Date, asOf: Date): number {
  const month = birth.getUTCMonth()
  // A 29 February birthday falls on 28 February in non-leap years.
  const dayFor = (year: number) => Math.min(birth.getUTCDate(), daysInMonth(year, month))
  let year = asOf.getUTCFullYear()
  let next = new Date(Date.UTC(year, month, dayFor(year)))
  if (next.getTime() < asOf.getTime()) {
    year += 1
    next = new Date(Date.UTC(year, month, dayFor(year)))
  }
  return totalDaysBetween(asOf, next)
}
