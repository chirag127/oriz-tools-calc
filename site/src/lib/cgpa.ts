/** CBSE multiplier for converting a 10-point CGPA to a percentage. */
export const CBSE_MULTIPLIER = 9.5

export function cgpaToPercent(cgpa: number, multiplier: number = CBSE_MULTIPLIER): number {
  return cgpa * multiplier
}

export function percentToCgpa(percent: number, multiplier: number = CBSE_MULTIPLIER): number {
  return multiplier === 0 ? Number.NaN : percent / multiplier
}

export interface Semester {
  gpa: number
  credits: number
}

/** Credit-weighted CGPA across semesters. Semesters with no credits are ignored. */
export function weightedCgpa(semesters: readonly Semester[]): number {
  let points = 0
  let credits = 0
  for (const s of semesters) {
    if (!(s.credits > 0) || Number.isNaN(s.gpa)) continue
    points += s.gpa * s.credits
    credits += s.credits
  }
  return credits === 0 ? Number.NaN : points / credits
}
