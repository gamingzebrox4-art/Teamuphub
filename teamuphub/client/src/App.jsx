import { useEffect } from 'react'
import { Routes, Route, useLocation, Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useAppDispatch, useAppSelector } from './store/hooks.js'
import { fetchMe } from './slices/authSlice.js'
import Landing from './pages/Landing.jsx'
import Auth from './pages/Auth.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Teams from './pages/Teams.jsx'
import Projects from './pages/Projects.jsx'
import Profile from './pages/Profile.jsx'
import AdminPanel from './pages/AdminPanel.jsx'
import { Sun, Moon, Menu } from 'lucide-react'

const pageVariants = {
  initial: { opacity: 0, y: 12 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -12 },
}

function Navbar() {
  const { theme } = useAppSelector((s) => s.ui)
  const dispatch = useAppDispatch()
  const isDark = theme === 'dark'
  const toggleTheme = () => {
    const next = isDark ? 'light' : 'dark'
    document.documentElement.classList.toggle('dark', next === 'dark')
    dispatch({ type: 'ui/setTheme', payload: next })
  }
  return (
    <div className="fixed top-0 inset-x-0 z-40">
      <div className="mx-auto max-w-7xl px-4 py-3">
        <div className="glass flex items-center justify-between px-4 py-2">
          <Link to="/" className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-2xl bg-gradient-to-br from-brand-500 to-purple-500" />
            <span className="font-semibold">TeamUpHub</span>
          </Link>
          <div className="hidden md:flex items-center gap-6 text-sm">
            <Link to="/teams" className="hover:text-brand-400">Teams</Link>
            <Link to="/projects" className="hover:text-brand-400">Freelance</Link>
            <Link to="/dashboard" className="hover:text-brand-400">Dashboard</Link>
            <Link to="/profile" className="hover:text-brand-400">Profile</Link>
          </div>
          <div className="flex items-center gap-2">
            <button aria-label="toggle theme" onClick={toggleTheme} className="btn-primary px-3 py-2">
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button className="md:hidden btn-primary px-3 py-2" aria-label="menu">
              <Menu size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function App() {
  const location = useLocation()
  const dispatch = useAppDispatch()
  const { isAuthenticatedChecked } = useAppSelector((s) => s.auth)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', true)
    dispatch(fetchMe())
  }, [dispatch])

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-white to-white dark:from-[#0b1020] dark:via-[#0b1020] dark:to-[#0b1020]">
      <Navbar />
      <div className="pt-24 mx-auto max-w-7xl px-4">
        <AnimatePresence mode="wait">
          <motion.div key={location.pathname} initial="initial" animate="in" exit="out" variants={pageVariants} transition={{ duration: 0.25 }}>
            <Routes location={location}>
              <Route path="/" element={<Landing />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/teams" element={<Teams />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/admin" element={<AdminPanel />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

export default App
