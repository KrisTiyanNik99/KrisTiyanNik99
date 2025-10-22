export default function EntityForm({ entityName, setEntityName, packageName, setPackageName, onGenerate, submitting }) {
  return (
    <div className="grid md:grid-cols-2 gap-4">
      <div className="space-y-2">
        <label className="label" htmlFor="entityName">Entity Name</label>
        <input id="entityName" className="input w-full" placeholder="Employee" value={entityName} onChange={(e) => setEntityName(e.target.value)} />
      </div>
      <div className="space-y-2">
        <label className="label" htmlFor="packageName">Package (preview only)</label>
        <input id="packageName" className="input w-full" placeholder="com.example.demopegasystem.models" value={packageName} onChange={(e) => setPackageName(e.target.value)} />
      </div>
      <div className="md:col-span-2 flex justify-end">
        <button className="btn btn-primary" onClick={onGenerate} disabled={submitting}>
          {submitting ? 'Generating…' : 'Generate Entity'}
        </button>
      </div>
    </div>
  )
}
