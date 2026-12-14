export type EfficiencyUnit = 'kmpl' | 'l100'

/** Litres used per 1 km for the given efficiency figure. */
export function litresPerKm(efficiency: number, unit: EfficiencyUnit): number {
  if (!(efficiency > 0)) return Number.NaN
  return unit === 'kmpl' ? 1 / efficiency : efficiency / 100
}

export interface TripCost {
  distanceKm: number
  litres: number
  cost: number
  costPerKm: number
}

export function tripCost(distanceKm: number, efficiency: number, unit: EfficiencyUnit, pricePerLitre: number, roundTrip = false): TripCost {
  const distance = roundTrip ? distanceKm * 2 : distanceKm
  const litres = distance * litresPerKm(efficiency, unit)
  const cost = litres * pricePerLitre
  return { distanceKm: distance, litres, cost, costPerKm: distance > 0 ? cost / distance : Number.NaN }
}
