/** Safe expression evaluator for the scientific calculator. No eval: a small recursive descent parser. */
export type AngleMode = 'deg' | 'rad'

export class CalcError extends Error {}

type Fn = (x: number, mode: AngleMode) => number
const toRad = (x: number, mode: AngleMode) => (mode === 'deg' ? (x * Math.PI) / 180 : x)
const fromRad = (x: number, mode: AngleMode) => (mode === 'deg' ? (x * 180) / Math.PI : x)

const FUNCTIONS: Record<string, Fn> = {
  sin: (x, m) => Math.sin(toRad(x, m)),
  cos: (x, m) => Math.cos(toRad(x, m)),
  tan: (x, m) => Math.tan(toRad(x, m)),
  asin: (x, m) => fromRad(Math.asin(x), m),
  acos: (x, m) => fromRad(Math.acos(x), m),
  atan: (x, m) => fromRad(Math.atan(x), m),
  ln: (x) => Math.log(x),
  log: (x) => Math.log10(x),
  sqrt: (x) => Math.sqrt(x),
  cbrt: (x) => Math.cbrt(x),
  abs: (x) => Math.abs(x),
  exp: (x) => Math.exp(x),
}
const CONSTANTS: Record<string, number> = { pi: Math.PI, e: Math.E }

function factorial(n: number): number {
  if (!Number.isInteger(n) || n < 0 || n > 170) throw new CalcError('Factorial needs an integer from 0 to 170')
  let r = 1
  for (let i = 2; i <= n; i++) r *= i
  return r
}

export function evaluate(input: string, mode: AngleMode = 'deg'): number {
  const src = input.replace(/\s+/g, '').replace(/×/g, '*').replace(/÷/g, '/').replace(/π/g, 'pi').replace(/√/g, 'sqrt')
  if (src === '') throw new CalcError('Enter an expression')
  let pos = 0

  const peek = () => src[pos] ?? ''
  const eat = (ch: string) => {
    if (peek() === ch) {
      pos += 1
      return true
    }
    return false
  }

  // expr := term (('+'|'-') term)*
  function expr(): number {
    let v = term()
    for (;;) {
      if (eat('+')) v += term()
      else if (eat('-')) v -= term()
      else return v
    }
  }
  // term := unary (('*'|'/') unary | implicit multiplication)*
  function term(): number {
    let v = unary()
    for (;;) {
      if (eat('*')) v *= unary()
      else if (eat('/')) v /= unary()
      else if (peek() === '(' || /[a-z]/.test(peek())) v *= power()
      else return v
    }
  }
  function unary(): number {
    if (eat('-')) return -unary()
    if (eat('+')) return unary()
    return power()
  }
  // power := postfix ('^' unary)?   (right associative, binds tighter than unary minus on the left)
  function power(): number {
    const base = postfix()
    if (eat('^')) return base ** unary()
    return base
  }
  // postfix := primary ('!' | '%')*
  function postfix(): number {
    let v = primary()
    for (;;) {
      if (eat('!')) v = factorial(v)
      else if (eat('%')) v /= 100
      else return v
    }
  }
  function primary(): number {
    if (eat('(')) {
      const v = expr()
      if (!eat(')')) throw new CalcError('Missing closing bracket')
      return v
    }
    const num = /^(\d+\.?\d*|\.\d+)(e[+-]?\d+)?/i.exec(src.slice(pos))
    if (num) {
      pos += num[0].length
      return Number(num[0])
    }
    const word = /^[a-z]+/.exec(src.slice(pos))
    if (word) {
      const name = word[0]
      if (name in CONSTANTS) {
        pos += name.length
        return CONSTANTS[name] as number
      }
      const fn = FUNCTIONS[name]
      if (fn) {
        pos += name.length
        if (!eat('(')) throw new CalcError(`${name} needs brackets, like ${name}(1)`)
        const arg = expr()
        if (!eat(')')) throw new CalcError('Missing closing bracket')
        return fn(arg, mode)
      }
      throw new CalcError(`Unknown name: ${name}`)
    }
    throw new CalcError(pos >= src.length ? 'Expression ends too early' : `Unexpected "${peek()}"`)
  }

  const result = expr()
  if (pos < src.length) throw new CalcError(`Unexpected "${peek()}"`)
  if (!Number.isFinite(result)) throw new CalcError('Result is not a finite number')
  return result
}

/** Tidy a result for display: remove floating point noise such as 0.30000000000000004. */
export function formatResult(value: number): string {
  if (Object.is(value, -0)) return '0'
  const rounded = Number(value.toPrecision(12))
  const abs = Math.abs(rounded)
  if (abs !== 0 && (abs >= 1e15 || abs < 1e-9)) return rounded.toExponential(6).replace(/\.?0+e/, 'e')
  return String(rounded)
}
