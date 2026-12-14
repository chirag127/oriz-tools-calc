export type BmiCategory = 'Underweight' | 'Normal weight' | 'Overweight' | 'Obese'

export function bmi(weightKg: number, heightM: number): number {
  if (!(weightKg > 0) || !(heightM > 0)) return Number.NaN
  return weightKg / (heightM * heightM)
}

/** WHO adult categories. */
export function bmiCategory(value: number): BmiCategory | null {
  if (Number.isNaN(value)) return null
  if (value < 18.5) return 'Underweight'
  if (value < 25) return 'Normal weight'
  if (value < 30) return 'Overweight'
  return 'Obese'
}

export function lbToKg(lb: number): number {
  return lb * 0.45359237
}

export function ftInToM(feet: number, inches: number): number {
  return (feet * 12 + inches) * 0.0254
}

/** Weight range in kg that gives a BMI of 18.5 to 24.9 at the given height. */
export function healthyRangeKg(heightM: number): { min: number; max: number } {
  return { min: 18.5 * heightM * heightM, max: 24.9 * heightM * heightM }
}
