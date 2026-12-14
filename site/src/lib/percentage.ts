/** Percentage helpers. All functions are pure and return NaN when the result is undefined. */
export function percentOf(percent: number, value: number): number {
  return (percent / 100) * value
}

export function whatPercent(part: number, whole: number): number {
  return whole === 0 ? Number.NaN : (part / whole) * 100
}

export function percentChange(from: number, to: number): number {
  return from === 0 ? Number.NaN : ((to - from) / Math.abs(from)) * 100
}

export function addPercent(value: number, percent: number): number {
  return value * (1 + percent / 100)
}

export function subtractPercent(value: number, percent: number): number {
  return value * (1 - percent / 100)
}
