import { NOT_VET_ADVICE, SOURCES } from '../lib/livestock-sources'

export default function SourceList({ ids }: { ids: string[] }) {
  const list = [...new Set(ids)].map((id) => SOURCES[id]).filter(Boolean)
  return (
    <div className="grid min-w-0 gap-3 text-sm [overflow-wrap:anywhere]">
      <p role="note" className="rounded-lg border bg-muted/40 p-3"><strong>Not veterinary advice.</strong> {NOT_VET_ADVICE}</p>
      <div>
        <p className="font-medium">Sources</p>
        <ul className="mt-1 list-disc pl-5">
          {list.map((s) => (
            <li key={s.id}>
              <a className="rounded-sm underline underline-offset-4 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring" href={s.url} rel="noopener noreferrer" target="_blank">{s.publisher}: {s.title}{s.year ? ` (${s.year})` : ''}</a>
              {s.read ? '' : ' (figures seen in a search summary; page not read directly)'}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
