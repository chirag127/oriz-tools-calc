# oriz-tools-calc

Free calculators for ORIZ Tools, served at `/tools/calc/`. Everything runs in the browser. Nothing is uploaded.

Tools: percentage, age, date difference, BMI, scientific calculator, CGPA to percent, fuel cost.
Finance calculators (EMI, SIP, tax, GST, XIRR) live at `/money/`; the calc pages link to them.

## Layout

- `site/` Astro (static) with React islands, Tailwind v4 and the `oriz-kit` shell (`ToolPage`).
- `subs/` reserved for child repos.

## Commands

Run inside `site/`:

- `pnpm install`
- `pnpm test` (Vitest, one suite per tool function)
- `pnpm build` (output in `site/out/`)

Licence: AGPL-3.0-or-later.
