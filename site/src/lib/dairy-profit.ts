export interface DairyInput {
  animals: number
  /** Average litres per milking animal per day. */
  milkPerDay: number
  /** Days per year each animal is milked. */
  milkingDays: number
  pricePerLitre: number
  /** Feed cost per animal per day, all 365 days. */
  feedPerDay: number
  /** Labour, vet, power and other cost per animal per day. */
  otherPerDay: number
  /** Yearly cost per animal, for example insurance or vaccination. */
  yearlyPerAnimal: number
}

export interface DairyResult {
  litresPerYear: number
  revenue: number
  cost: number
  profit: number
  profitPerMonth: number
  profitPerAnimalPerDay: number
  /** Profit as a share of revenue, in percent. NaN when revenue is zero. */
  marginPercent: number
  /** Total cost per litre sold, which is also the break-even milk price. NaN when no milk is sold. */
  costPerLitre: number
}

const DAYS = 365

export function dairyProfit(i: DairyInput): DairyResult {
  const nan = Number.NaN
  const bad = !(i.animals > 0) || !(i.milkPerDay >= 0) || !(i.milkingDays >= 0 && i.milkingDays <= DAYS) || ![i.pricePerLitre, i.feedPerDay, i.otherPerDay, i.yearlyPerAnimal].every((v) => v >= 0)
  if (bad) return { litresPerYear: nan, revenue: nan, cost: nan, profit: nan, profitPerMonth: nan, profitPerAnimalPerDay: nan, marginPercent: nan, costPerLitre: nan }
  const litresPerYear = i.animals * i.milkPerDay * i.milkingDays
  const revenue = litresPerYear * i.pricePerLitre
  const cost = i.animals * ((i.feedPerDay + i.otherPerDay) * DAYS + i.yearlyPerAnimal)
  const profit = revenue - cost
  return {
    litresPerYear,
    revenue,
    cost,
    profit,
    profitPerMonth: profit / 12,
    profitPerAnimalPerDay: profit / (i.animals * DAYS),
    marginPercent: revenue > 0 ? (profit / revenue) * 100 : nan,
    costPerLitre: litresPerYear > 0 ? cost / litresPerYear : nan,
  }
}
