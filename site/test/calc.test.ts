import { describe, expect, it } from 'vitest'
import { calcAge, daysToNextBirthday } from '../src/lib/age'
import { bmi, bmiCategory, ftInToM, healthyRangeKg, lbToKg } from '../src/lib/bmi'
import { cgpaToPercent, percentToCgpa, weightedCgpa } from '../src/lib/cgpa'
import { dateDiff } from '../src/lib/date-difference'
import { parseDate } from '../src/lib/dates'
import { litresPerKm, tripCost } from '../src/lib/fuel-cost'
import { addPercent, percentChange, percentOf, subtractPercent, whatPercent } from '../src/lib/percentage'
import { CalcError, evaluate, formatResult } from '../src/lib/scientific'

const d = (s: string) => parseDate(s) as Date

describe('percentage', () => {
  it('percent of', () => expect(percentOf(20, 150)).toBe(30))
  it('what percent', () => {
    expect(whatPercent(25, 200)).toBe(12.5)
    expect(whatPercent(1, 0)).toBeNaN()
  })
  it('change', () => {
    expect(percentChange(50, 75)).toBe(50)
    expect(percentChange(80, 60)).toBe(-25)
    expect(percentChange(0, 5)).toBeNaN()
  })
  it('add and subtract', () => {
    expect(addPercent(200, 10)).toBeCloseTo(220)
    expect(subtractPercent(200, 25)).toBe(150)
  })
})

describe('dates', () => {
  it('rejects bad dates', () => {
    expect(parseDate('2023-02-30')).toBeNull()
    expect(parseDate('nope')).toBeNull()
    expect(parseDate('2024-02-29')).not.toBeNull()
  })
})

describe('age', () => {
  it('years months days', () => {
    const a = calcAge(d('1990-05-15'), d('2024-03-10'))
    expect(a).toMatchObject({ years: 33, months: 9, days: 24 })
  })
  it('exact birthday', () => {
    expect(calcAge(d('2000-01-01'), d('2020-01-01'))).toMatchObject({ years: 20, months: 0, days: 0, totalDays: 7305 })
  })
  it('future birth is null', () => expect(calcAge(d('2030-01-01'), d('2024-01-01'))).toBeNull())
  it('counts a leap-day birthday on 28 February in a non-leap year', () => {
    expect(calcAge(d('2020-02-29'), d('2021-02-28'))).toMatchObject({ years: 1, months: 0, days: 0, daysToNextBirthday: 0 })
  })
  it('days to next birthday', () => {
    expect(daysToNextBirthday(d('1990-03-20'), d('2024-03-10'))).toBe(10)
    expect(daysToNextBirthday(d('1990-03-10'), d('2024-03-10'))).toBe(0)
    expect(daysToNextBirthday(d('1990-01-01'), d('2024-12-31'))).toBe(1)
    expect(daysToNextBirthday(d('2000-02-29'), d('2023-03-01'))).toBe(365)
  })
})

describe('date difference', () => {
  it('basic span', () => {
    expect(dateDiff(d('2024-01-01'), d('2024-03-15'))).toMatchObject({ months: 2, days: 14, totalDays: 74, totalWeeks: 10, remainderDays: 4, reversed: false })
  })
  it('reversed order', () => {
    expect(dateDiff(d('2024-03-15'), d('2024-01-01'))).toMatchObject({ totalDays: 74, reversed: true })
  })
  it('leap year', () => expect(dateDiff(d('2024-02-28'), d('2024-03-01')).totalDays).toBe(2))
  it('uses the last day of a shorter month without negative remainder days', () => {
    expect(dateDiff(d('2023-01-31'), d('2023-03-01'))).toMatchObject({ years: 0, months: 1, days: 1, totalDays: 29 })
    expect(dateDiff(d('2024-01-31'), d('2024-03-01'))).toMatchObject({ years: 0, months: 1, days: 1, totalDays: 30 })
    expect(dateDiff(d('2023-03-01'), d('2023-01-31'))).toMatchObject({ years: 0, months: 1, days: 1, reversed: true })
  })
})

describe('bmi', () => {
  it('value and category', () => {
    expect(bmi(70, 1.75)).toBeCloseTo(22.857, 3)
    expect(bmiCategory(22.9)).toBe('Normal weight')
    expect(bmiCategory(17)).toBe('Underweight')
    expect(bmiCategory(27)).toBe('Overweight')
    expect(bmiCategory(31)).toBe('Obese')
  })
  it('invalid input', () => expect(bmi(0, 1.7)).toBeNaN())
  it('imperial', () => {
    expect(lbToKg(154.3235)).toBeCloseTo(70, 2)
    expect(ftInToM(5, 9)).toBeCloseTo(1.7526, 4)
  })
  it('healthy range', () => expect(healthyRangeKg(1.75).min).toBeCloseTo(56.66, 2))
})

describe('scientific', () => {
  it('arithmetic and precedence', () => {
    expect(evaluate('2+3*4')).toBe(14)
    expect(evaluate('(2+3)*4')).toBe(20)
    expect(evaluate('2^3^2')).toBe(512)
    expect(evaluate('-2^2')).toBe(-4)
    expect(evaluate('10/4')).toBe(2.5)
  })
  it('functions in degrees and radians', () => {
    expect(evaluate('sin(30)', 'deg')).toBeCloseTo(0.5, 10)
    expect(evaluate('sin(pi/2)', 'rad')).toBeCloseTo(1, 10)
    expect(evaluate('atan(1)', 'deg')).toBeCloseTo(45, 10)
    expect(evaluate('log(1000)')).toBeCloseTo(3, 10)
    expect(evaluate('ln(e)')).toBeCloseTo(1, 10)
    expect(evaluate('sqrt(16)')).toBe(4)
  })
  it('factorial, percent and implicit multiplication', () => {
    expect(evaluate('5!')).toBe(120)
    expect(evaluate('50%')).toBe(0.5)
    expect(evaluate('2(3+1)')).toBe(8)
    expect(evaluate('2pi')).toBeCloseTo(6.283185, 5)
    expect(evaluate('2e')).toBeCloseTo(5.436563, 5)
    expect(evaluate('1.5e3')).toBe(1500)
  })
  it('errors', () => {
    expect(() => evaluate('')).toThrow(CalcError)
    expect(() => evaluate('2+')).toThrow(CalcError)
    expect(() => evaluate('(1+2')).toThrow(CalcError)
    expect(() => evaluate('foo(1)')).toThrow(CalcError)
    expect(() => evaluate('1/0')).toThrow(CalcError)
    expect(() => evaluate('2.5!')).toThrow(CalcError)
    expect(() => evaluate('1+2)')).toThrow(CalcError)
  })
  it('formats float noise', () => {
    expect(formatResult(0.1 + 0.2)).toBe('0.3')
    expect(formatResult(1e21)).toBe('1e+21')
  })
})

describe('cgpa', () => {
  it('CBSE conversion', () => {
    expect(cgpaToPercent(8.4)).toBeCloseTo(79.8, 6)
    expect(percentToCgpa(95)).toBeCloseTo(10, 6)
  })
  it('weighted cgpa', () => {
    expect(weightedCgpa([{ gpa: 8, credits: 20 }, { gpa: 9, credits: 30 }, { gpa: 5, credits: 0 }])).toBeCloseTo(8.6, 6)
    expect(weightedCgpa([])).toBeNaN()
  })
})

describe('fuel cost', () => {
  it('litres per km', () => {
    expect(litresPerKm(20, 'kmpl')).toBeCloseTo(0.05, 6)
    expect(litresPerKm(8, 'l100')).toBeCloseTo(0.08, 6)
    expect(litresPerKm(0, 'kmpl')).toBeNaN()
  })
  it('trip cost', () => {
    const t = tripCost(200, 20, 'kmpl', 100)
    expect(t.litres).toBeCloseTo(10, 6)
    expect(t.cost).toBeCloseTo(1000, 6)
    expect(t.costPerKm).toBeCloseTo(5, 6)
    expect(tripCost(200, 20, 'kmpl', 100, true).cost).toBeCloseTo(2000, 6)
  })
})
