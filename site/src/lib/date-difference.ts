import { totalDaysBetween, type Ymd, ymdBetween } from './dates'

export interface DateDiff extends Ymd {
  totalDays: number
  totalWeeks: number
  remainderDays: number
  /** True when the first date is after the second. The difference is still reported as a positive span. */
  reversed: boolean
}

export function dateDiff(a: Date, b: Date): DateDiff {
  const reversed = a.getTime() > b.getTime()
  const [from, to] = reversed ? [b, a] : [a, b]
  const totalDays = totalDaysBetween(from, to)
  return {
    ...ymdBetween(from, to),
    totalDays,
    totalWeeks: Math.floor(totalDays / 7),
    remainderDays: totalDays % 7,
    reversed,
  }
}

/** Add (or subtract) whole days to a date. */
export function addDays(date: Date, days: number): Date {
  return new Date(date.getTime() + days * 86_400_000)
}
