export default function EntityList({ entities }) {
  if (!entities || entities.length === 0) {
    return <div className="text-sm text-slate-400">No entities yet.</div>
  }
  return (
    <ul className="space-y-2">
      {entities.map((e) => (
        <li key={e} className="flex items-center justify-between bg-accent/40 border border-border rounded-lg px-3 py-2">
          <span>{e}</span>
          <span className="text-xs text-slate-400">.java</span>
        </li>
      ))}
    </ul>
  )
}
