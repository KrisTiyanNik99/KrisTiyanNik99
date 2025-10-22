import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="grid gap-6 md:grid-cols-2 items-center">
      <section className="space-y-4">
        <h1 className="text-3xl md:text-4xl font-semibold">Design Pega Entities visually</h1>
        <p className="text-slate-300">
          Build, preview, and generate Java entities powered by your Spring Boot PegaEntityBuilder.
          Drag-and-drop fields, get instant code previews, and generate classes with a click.
        </p>
        <div className="flex gap-3">
          <Link to="/studio" className="btn btn-primary">Create New Pega Entity</Link>
          <a href="https://react.dev" target="_blank" rel="noreferrer" className="btn btn-muted">Learn React</a>
        </div>
      </section>
      <section className="card p-6">
        <div className="aspect-[16/10] rounded-lg bg-gradient-to-br from-indigo-600/30 to-purple-600/20 border border-indigo-600/20 grid place-items-center">
          <div className="text-center">
            <div className="text-6xl">⚙️</div>
            <p className="text-slate-300 mt-2">Pega Entity Builder</p>
          </div>
        </div>
      </section>
    </div>
  )
}
