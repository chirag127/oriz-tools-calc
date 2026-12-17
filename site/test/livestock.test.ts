import { describe, expect, it } from 'vitest'
import { dairyProfit } from '../src/lib/dairy-profit'
import { parseDate, toIso } from '../src/lib/dates'
import { FEED_STANDARDS, feedPlan } from '../src/lib/feed-calculator'
import { NOT_VET_ADVICE, SOURCES } from '../src/lib/livestock-sources'
import { addAge, buildSchedule, RULES, statusOf } from '../src/lib/livestock-vaccination'

const d = (s: string) => parseDate(s) as Date

describe('livestock sources', () => {
  it('has valid https URLs and a not-veterinary-advice note', () => {
    expect(NOT_VET_ADVICE.toLowerCase()).toContain('not veterinary advice')
    for (const s of Object.values(SOURCES)) {
      expect(s.url.startsWith('https://')).toBe(true)
      expect(s.publisher.length).toBeGreaterThan(0)
    }
  })

  it('every rule sourceId resolves to a defined source', () => {
    for (const r of RULES) {
      for (const id of r.sourceIds) {
        expect(SOURCES[id]).toBeDefined()
      }
    }
  })
})

describe('livestock vaccination', () => {
  it('adds days, weeks, months and clamps month ends', () => {
    expect(toIso(addAge(d('2026-01-31'), { n: 1, unit: 'month' }))).toBe('2026-02-28')
    expect(toIso(addAge(d('2024-01-31'), { n: 1, unit: 'month' }))).toBe('2024-02-29')
    expect(toIso(addAge(d('2026-01-01'), { n: 5, unit: 'day' }))).toBe('2026-01-06')
    expect(toIso(addAge(d('2026-01-01'), { n: 7, unit: 'week' }))).toBe('2026-02-19')
  })

  it('builds cattle schedule with unknown theileriosis kept separate', () => {
    const s = buildSchedule('cattle', d('2026-01-01'))
    expect(s.unknown.map((u) => u.id)).toEqual(['cattle-theileria'])
    const hsbqFirst = s.events.find((e) => e.ruleId === 'cattle-hsbq' && e.kind === 'first')
    const hsbqRepeat = s.events.find((e) => e.ruleId === 'cattle-hsbq' && e.kind === 'repeat')
    expect(hsbqFirst && toIso(hsbqFirst.date)).toBe('2026-07-01')
    expect(hsbqRepeat && toIso(hsbqRepeat.date)).toBe('2027-07-01')
    const bruc = s.events.find((e) => e.ruleId === 'cattle-brucella')
    expect(bruc && toIso(bruc.date)).toBe('2026-05-01')
    expect(bruc?.latest && toIso(bruc.latest)).toBe('2026-09-01')
  })

  it('builds goat schedule with booster and 3-year PPR repeat', () => {
    const s = buildSchedule('goat', d('2026-01-01'))
    expect(s.unknown).toHaveLength(0)
    const pprRepeat = s.events.find((e) => e.ruleId === 'goat-ppr' && e.kind === 'repeat')
    expect(pprRepeat && toIso(pprRepeat.date)).toBe('2029-03-31')
    const poxBooster = s.events.find((e) => e.ruleId === 'goat-pox' && e.kind === 'booster')
    expect(poxBooster && toIso(poxBooster.date)).toBe('2026-04-22')
    expect(poxBooster?.latest && toIso(poxBooster.latest)).toBe('2026-04-29')
  })

  it('builds layer and broiler schedules with Marek unknown', () => {
    const layer = buildSchedule('layer', d('2026-01-01'))
    expect(layer.unknown.map((u) => u.id)).toEqual(['layer-marek'])
    expect(layer.events.find((e) => e.ruleId === 'layer-lasota-1')?.date).toEqual(d('2026-01-06'))
    expect(layer.events.find((e) => e.ruleId === 'layer-pox')?.date).toEqual(d('2026-02-19'))

    const broiler = buildSchedule('broiler', d('2026-01-01'))
    expect(broiler.unknown.map((u) => u.id)).toEqual(['broiler-marek', 'broiler-pox'])
    expect(broiler.events.find((e) => e.ruleId === 'broiler-lasota-1')?.date).toEqual(d('2026-01-04'))
  })

  it('computes overdue, due-soon and upcoming statuses across windows', () => {
    const s = buildSchedule('cattle', d('2026-01-01'))
    const fmd = s.events.find((e) => e.ruleId === 'cattle-fmd' && e.kind === 'first')!
    // window 2026-05-01 to 2026-06-01
    expect(statusOf(fmd, d('2026-04-01'))).toBe('upcoming')
    expect(statusOf(fmd, d('2026-04-20'))).toBe('due-soon')
    expect(statusOf(fmd, d('2026-05-15'))).toBe('due-soon')
    expect(statusOf(fmd, d('2026-06-02'))).toBe('overdue')
  })
})

describe('feed calculator', () => {
  it('computes NDDB cow ration and optional costs', () => {
    const p = feedPlan('cow', 400, 10, { concentrate: 30, green: 3, dry: 6 })
    expect(p).not.toBeNull()
    expect(p!.concentrateKg[0]).toBeCloseTo(5.5)
    expect(p!.concentrateKg[1]).toBeCloseTo(6.0)
    expect(p!.greenFodderKg).toEqual([15, 20])
    expect(p!.dryFodderKg).toBe(6)
    expect(p!.dryMatterIntakeKg).toEqual([8, 16])
    // min: 5.5*30 + 15*3 + 6*6 = 165 + 45 + 36 = 246
    // max: 6.0*30 + 20*3 + 6*6 = 180 + 60 + 36 = 276
    expect(p!.costPerDay?.[0]).toBeCloseTo(246)
    expect(p!.costPerDay?.[1]).toBeCloseTo(276)
    expect(p!.costPerLitre?.[0]).toBeCloseTo(24.6)
  })

  it('computes NDDB buffalo ration without prices', () => {
    const p = feedPlan('buffalo', 500, 8)
    expect(p).not.toBeNull()
    expect(p!.concentrateKg[0]).toBeCloseTo(6.0)
    expect(p!.concentrateKg[1]).toBeCloseTo(6.5)
    expect(p!.costPerDay).toBeNull()
    expect(p!.costPerLitre).toBeNull()
  })

  it('returns null for species without official figures and for bad inputs', () => {
    expect(FEED_STANDARDS.goat.maintenanceConcentrateKg).toBeNull()
    expect(feedPlan('goat', 30, 1)).toBeNull()
    expect(feedPlan('layer', 2, 0)).toBeNull()
    expect(feedPlan('broiler', 2, 0)).toBeNull()
    expect(feedPlan('cow', 0, 10)).toBeNull()
    expect(feedPlan('cow', 400, -1)).toBeNull()
  })
})

describe('dairy profit', () => {
  it('computes yearly revenue, cost, profit, margin and break-even price', () => {
    const r = dairyProfit({
      animals: 5,
      milkPerDay: 10,
      milkingDays: 300,
      pricePerLitre: 40,
      feedPerDay: 150,
      otherPerDay: 30,
      yearlyPerAnimal: 1500,
    })
    // litres: 15000, revenue: 600000
    // cost: 5 * (180 * 365 + 1500) = 5 * 67200 = 336000
    // profit: 264000
    expect(r.litresPerYear).toBe(15000)
    expect(r.revenue).toBe(600000)
    expect(r.cost).toBe(336000)
    expect(r.profit).toBe(264000)
    expect(r.profitPerMonth).toBe(22000)
    expect(r.marginPercent).toBeCloseTo(44)
    expect(r.costPerLitre).toBeCloseTo(22.4)
    expect(r.profitPerAnimalPerDay).toBeCloseTo(264000 / (5 * 365))
  })

  it('handles zero milk and invalid inputs', () => {
    const zeroMilk = dairyProfit({ animals: 1, milkPerDay: 0, milkingDays: 300, pricePerLitre: 40, feedPerDay: 100, otherPerDay: 0, yearlyPerAnimal: 0 })
    expect(zeroMilk.revenue).toBe(0)
    expect(zeroMilk.profit).toBe(-36500)
    expect(zeroMilk.marginPercent).toBeNaN()
    expect(zeroMilk.costPerLitre).toBeNaN()

    const bad = dairyProfit({ animals: 0, milkPerDay: 10, milkingDays: 300, pricePerLitre: 40, feedPerDay: 100, otherPerDay: 0, yearlyPerAnimal: 0 })
    expect(bad.profit).toBeNaN()

    const badDays = dairyProfit({ animals: 1, milkPerDay: 10, milkingDays: 400, pricePerLitre: 40, feedPerDay: 100, otherPerDay: 0, yearlyPerAnimal: 0 })
    expect(badDays.profit).toBeNaN()
  })
})
