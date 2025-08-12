import { Link, NavLink } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { LogOut, Menu, Sun, Moon } from 'lucide-react'
import { useState } from 'react'
import { logoutThunk } from '../slices/authSlice.js'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { isAuthenticated, user } = useSelector((s) => s.auth)
  const { theme } = useSelector((s) => s.ui)
  const dispatch = useDispatch()

  function toggleTheme() {
    const isDark = document.documentElement.classList.toggle('dark')
    localStorage.setItem('theme', isDark ? 'dark' : 'light')
  }

  return (
    <header className="sticky top-0 z-40 bg-white/60 dark:bg-black/40 backdrop-blur glass border-b border-border">
      <div className="container py-4 flex items-center justify-between">
        <Link to="/" className="text-xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">TeamUpHub</Link>
        <nav className="hidden md:flex gap-6 text-sm">
          <NavLink to="/teams" className={({isActive}) => isActive ? 'text-primary font-semibold' : 'text-muted-foreground hover:text-foreground'}>Teams</NavLink>
          <NavLink to="/projects" className={({isActive}) => isActive ? 'text-primary font-semibold' : 'text-muted-foreground hover:text-foreground'}>Freelance</NavLink>
          {isAuthenticated && <NavLink to="/dashboard" className={({isActive}) => isActive ? 'text-primary font-semibold' : 'text-muted-foreground hover:text-foreground'}>Dashboard</NavLink>}
          {isAuthenticated && <NavLink to="/profile" className={({isActive}) => isActive ? 'text-primary font-semibold' : 'text-muted-foreground hover:text-foreground'}>Profile</NavLink>}
          {user?.role === 'admin' && <NavLink to="/admin" className={({isActive}) => isActive ? 'text-primary font-semibold' : 'text-muted-foreground hover:text-foreground'}>Admin</NavLink>}
        </nav>
        <div className="flex items-center gap-3">
          <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-muted text-muted-foreground" aria-label="Toggle theme">
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          {isAuthenticated ? (
            <button onClick={() => dispatch(logoutThunk())} className="inline-flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-2xl shadow-soft">
              <LogOut size={16}/> Logout
            </button>
          ) : (
            <Link to="/auth" className="inline-flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-2xl shadow-soft">Sign In</Link>
          )}
          <button onClick={() => setOpen(!open)} className="md:hidden p-2 rounded-lg hover:bg-muted" aria-label="Menu">
            <Menu />
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden border-t border-border">
          <div className="container py-3 flex flex-col gap-3">
            <NavLink to="/teams">Teams</NavLink>
            <NavLink to="/projects">Freelance</NavLink>
            {isAuthenticated && <NavLink to="/dashboard">Dashboard</NavLink>}
            {isAuthenticated && <NavLink to="/profile">Profile</NavLink>}
            {user?.role === 'admin' && <NavLink to="/admin">Admin</NavLink>}
          </div>
        </div>
      )}
    </header>
  )
}