# oriz-tools-calc

Free calculators for ORIZ Tools, served at `/tools/calc/`. Everything runs in the browser. Nothing is uploaded.

Tools: percentage, age, date difference, BMI, scientific calculator, CGPA to percent, fuel cost, livestock vaccination calendar, livestock feed calculator, dairy profit.
Livestock tools cite ICAR-IVRI, NDDB, DAHD and state schedules. Figures not found in an official source are shown as not found. They are not veterinary advice.
Finance calculators (EMI, SIP, tax, GST, XIRR) live at `/money/`; the calc pages link to them.

## Layout

- `site/` Astro (static) with React islands, Tailwind v4 and the `oriz-kit` shell (`PageFrame`, `ToolPage`, `CardGrid`).
  The sidebar has two groups: Everyday and Livestock (`TOOL_GROUPS` in `site/src/lib/tools.ts`).
- `subs/` reserved for child repos.

## Commands

Run inside `site/`:

- `pnpm install`
- `pnpm test` (Vitest, one suite per tool function)
- `pnpm build` (output in `site/out/`)

Licence: AGPL-3.0-or-later.
