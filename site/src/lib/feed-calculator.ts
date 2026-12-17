export type FeedSpecies = 'cow' | 'buffalo' | 'goat' | 'layer' | 'broiler'
export type Range = [number, number]

export interface FeedStandard {
  species: FeedSpecies
  label: string
  /** Body weight the maintenance figure is quoted for. Null when no official figure was found. */
  referenceWeightKg: number | null
  maintenanceConcentrateKg: Range | null
  concentratePerLitreKg: number | null
  greenFodderKg: Range | null
  dryFodderKg: number | null
  dryMatterIntakePercent: Range | null
  sourceIds: string[]
}

const NONE = { referenceWeightKg: null, maintenanceConcentrateKg: null, concentratePerLitreKg: null, greenFodderKg: null, dryFodderKg: null, dryMatterIntakePercent: null, sourceIds: [] as string[] }

export const FEED_STANDARDS: Record<FeedSpecies, FeedStandard> = {
  cow: {
    species: 'cow', label: 'Dairy cow', referenceWeightKg: 400, maintenanceConcentrateKg: [1.5, 2.0], concentratePerLitreKg: 0.4,
    greenFodderKg: [15, 20], dryFodderKg: 6, dryMatterIntakePercent: [2, 4], sourceIds: ['nddbFeed', 'nddbFodder', 'nddbRation'],
  },
  buffalo: {
    species: 'buffalo', label: 'Dairy buffalo', referenceWeightKg: 500, maintenanceConcentrateKg: [2.0, 2.5], concentratePerLitreKg: 0.5,
    greenFodderKg: [15, 20], dryFodderKg: 6, dryMatterIntakePercent: [2, 4], sourceIds: ['nddbFeed', 'nddbFodder', 'nddbRation'],
  },
  goat: { species: 'goat', label: 'Goat', ...NONE },
  layer: { species: 'layer', label: 'Poultry (layer)', ...NONE },
  broiler: { species: 'broiler', label: 'Poultry (broiler)', ...NONE },
}

export interface Prices {
  concentrate: number
  green: number
  dry: number
}

export interface FeedPlan {
  concentrateKg: Range
  greenFodderKg: Range
  dryFodderKg: number
  dryMatterIntakeKg: Range
  /** Daily feed cost range, or null when a price is missing. */
  costPerDay: Range | null
  /** Feed cost per litre of milk, or null when there is no milk or no prices. */
  costPerLitre: Range | null
}

const scale = (r: Range, k: number): Range => [r[0] * k, r[1] * k]

/**
 * Daily ration from the NDDB guideline for one adult dairy animal.
 * Maintenance concentrate is scaled in proportion to body weight. That scaling is our assumption, not an NDDB rule.
 * Returns null when no official figure exists for the species or an input is invalid.
 */
export function feedPlan(species: FeedSpecies, weightKg: number, milkLitres: number, prices?: Partial<Prices>): FeedPlan | null {
  const s = FEED_STANDARDS[species]
  if (!s.referenceWeightKg || !s.maintenanceConcentrateKg || s.concentratePerLitreKg === null || !s.greenFodderKg || s.dryFodderKg === null || !s.dryMatterIntakePercent) return null
  if (!(weightKg > 0) || !(milkLitres >= 0)) return null
  const maint = scale(s.maintenanceConcentrateKg, weightKg / s.referenceWeightKg)
  const milk = s.concentratePerLitreKg * milkLitres
  const concentrateKg: Range = [maint[0] + milk, maint[1] + milk]
  const priced = prices && [prices.concentrate, prices.green, prices.dry].every((p) => typeof p === 'number' && Number.isFinite(p) && p >= 0)
  const cost = (c: number, g: number) => c * (prices?.concentrate ?? 0) + g * (prices?.green ?? 0) + (s.dryFodderKg as number) * (prices?.dry ?? 0)
  const costPerDay: Range | null = priced ? [cost(concentrateKg[0], s.greenFodderKg[0]), cost(concentrateKg[1], s.greenFodderKg[1])] : null
  return {
    concentrateKg,
    greenFodderKg: s.greenFodderKg,
    dryFodderKg: s.dryFodderKg,
    dryMatterIntakeKg: scale(s.dryMatterIntakePercent, weightKg / 100),
    costPerDay,
    costPerLitre: costPerDay && milkLitres > 0 ? [costPerDay[0] / milkLitres, costPerDay[1] / milkLitres] : null,
  }
}
