import { Routes, Route, Link, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Studio from './pages/Studio'

export default function App() {
  const location = useLocation();
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-border backdrop-blur supports-[backdrop-filter]:bg-background/70">
        <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500" />
            <span className="font-semibold">Pega Entity Builder Studio</span>
          </Link>
          <nav className="flex items-center gap-2 text-sm">
            <Link className={`px-3 py-1.5 rounded-lg hover:bg-accent/60 ${location.pathname==='/'?'bg-accent/60':''}`} to="/">Home</Link>
            <Link className={`px-3 py-1.5 rounded-lg hover:bg-accent/60 ${location.pathname.startsWith('/studio')?'bg-accent/60':''}`} to="/studio">Studio</Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/studio" element={<Studio />} />
        </Routes>
      </main>
    </div>
  )
}
