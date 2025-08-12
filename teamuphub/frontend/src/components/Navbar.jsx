import { Link, NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Menu, Sun, Moon } from 'lucide-react';
import { useState } from 'react';
import Button from './ui/Button.jsx';

export default function Navbar() {
  const { isAuthenticated } = useSelector((s) => s.auth);
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState(document.documentElement.classList.contains('dark') ? 'dark' : 'light');

  const toggleTheme = () => {
    const t = theme === 'dark' ? 'light' : 'dark';
    setTheme(t);
    localStorage.setItem('theme', t);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <header className="sticky top-0 z-50 backdrop-blur border-b border-white/10 bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="text-xl font-extrabold tracking-tight">
          <span className="bg-premium bg-clip-text text-transparent">TeamUpHub</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <NavLink to="/teams" className={({isActive}) => isActive ? 'text-primary' : 'hover:text-primary'}>Teams</NavLink>
          <NavLink to="/projects" className={({isActive}) => isActive ? 'text-primary' : 'hover:text-primary'}>Freelance</NavLink>
          {isAuthenticated && <NavLink to="/dashboard" className={({isActive}) => isActive ? 'text-primary' : 'hover:text-primary'}>Dashboard</NavLink>}
          <NavLink to="/profile" className={({isActive}) => isActive ? 'text-primary' : 'hover:text-primary'}>Profile</NavLink>
          <NavLink to="/admin" className={({isActive}) => isActive ? 'text-primary' : 'hover:text-primary'}>Admin</NavLink>
        </nav>
        <div className="flex items-center gap-2">
          <Button variant="ghost" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </Button>
          <Button aschild="true" className="hidden md:inline-flex">
            <Link to={isAuthenticated ? '/dashboard' : '/auth'}>{isAuthenticated ? 'Dashboard' : 'Sign in'}</Link>
          </Button>
          <button className="md:hidden" onClick={() => setOpen((v) => !v)}>
            <Menu />
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden border-t border-white/10 bg-background/80">
          <div className="container py-3 flex flex-col gap-3">
            <NavLink to="/teams" onClick={() => setOpen(false)}>Teams</NavLink>
            <NavLink to="/projects" onClick={() => setOpen(false)}>Freelance</NavLink>
            <NavLink to="/dashboard" onClick={() => setOpen(false)}>Dashboard</NavLink>
            <NavLink to="/profile" onClick={() => setOpen(false)}>Profile</NavLink>
            <NavLink to="/admin" onClick={() => setOpen(false)}>Admin</NavLink>
          </div>
        </div>
      )}
    </header>
  );
}