/** Calendar date helpers. Dates are plain y/m/d values in UTC so time zones never shift the result. */
export interface Ymd {
  years: number
  months: number
  days: number
}

export function parseDate(text: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text.trim())
  if (!m) return null
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])]
  const date = new Date(Date.UTC(y, mo - 1, d))
  if (date.getUTCFullYear() !== y || date.getUTCMonth() !== mo - 1 || date.getUTCDate() !== d) return null
  return date
}

export function toIso(date: Date): string {
  return date.toISOString().slice(0, 10)
}

export function todayUtc(now: Date = new Date()): Date {
  return new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()))
}

export function daysInMonth(year: number, monthIndex: number): number {
  return new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate()
}

export function totalDaysBetween(a: Date, b: Date): number {
  return Math.round((b.getTime() - a.getTime()) / 86_400_000)
}

/** Whole calendar months, clamped to month end, then remaining days. `from` must not be after `to`. */
export function ymdBetween(from: Date, to: Date): Ymd {
  let months = (to.getUTCFullYear() - from.getUTCFullYear()) * 12 + to.getUTCMonth() - from.getUTCMonth()
  const anchor = new Date(from)
  anchor.setUTCDate(1)
  anchor.setUTCMonth(from.getUTCMonth() + months)
  anchor.setUTCDate(Math.min(from.getUTCDate(), daysInMonth(anchor.getUTCFullYear(), anchor.getUTCMonth())))
  if (anchor > to) {
    months -= 1
    anchor.setUTCDate(1)
    anchor.setUTCMonth(anchor.getUTCMonth() - 1)
    anchor.setUTCDate(Math.min(from.getUTCDate(), daysInMonth(anchor.getUTCFullYear(), anchor.getUTCMonth())))
  }
  return { years: Math.floor(months / 12), months: months % 12, days: totalDaysBetween(anchor, to) }
}
