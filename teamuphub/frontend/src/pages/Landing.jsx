import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function Landing() {
  return (
    <div className="py-16">
      <div className="grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-4xl lg:text-6xl font-extrabold leading-tight">
            Build and Join Elite Teams.
            <span className="block bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">Freelance Smarter.</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="mt-4 text-lg text-muted-foreground">
            TeamUpHub connects creators, developers, and designers to form world-class teams and win projects.
          </motion.p>
          <div className="mt-8 flex gap-4">
            <Link to="/teams" className="inline-flex items-center bg-primary text-white px-6 py-3 rounded-3xl shadow-soft">Explore Teams</Link>
            <Link to="/projects" className="inline-flex items-center bg-secondary text-white px-6 py-3 rounded-3xl shadow-soft">Browse Projects</Link>
          </div>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="rounded-3xl p-8 glass shadow-glass">
          <img src="https://images.unsplash.com/photo-1526378722484-bd91ca387e72?q=80&w=1470&auto=format&fit=crop" alt="hero" className="rounded-2xl" />
        </motion.div>
      </div>
    </div>
  )
}