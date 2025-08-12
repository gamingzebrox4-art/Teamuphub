import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function Landing() {
  return (
    <div className="space-y-16">
      <section className="grid md:grid-cols-2 gap-10 items-center">
        <div className="space-y-6">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
            Build elite teams. Win premium gigs.
          </h1>
          <p className="text-gray-600 dark:text-gray-300 max-w-xl">
            TeamUpHub helps you form teams for software, design, and esports. Post and bid on freelance projects with a premium, modern experience.
          </p>
          <div className="flex gap-3">
            <Link to="/teams" className="btn-primary">Explore Teams</Link>
            <Link to="/projects" className="btn-primary from-purple-500 to-pink-500">Browse Projects</Link>
          </div>
        </div>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass p-6">
          <div className="aspect-video rounded-3xl bg-gradient-to-br from-brand-500/40 to-purple-500/30" />
          <div className="mt-6 grid grid-cols-3 gap-4">
            {['React', 'Node', 'Figma', 'Esports', 'AI', 'Web3'].map((t) => (
              <div key={t} className="card text-center py-6 text-sm">{t}</div>
            ))}
          </div>
        </motion.div>
      </section>

      <section className="grid md:grid-cols-3 gap-6">
        {[
          { t: 'Create Teams', d: 'Spin up teams with roles and recruit instantly.' },
          { t: 'Bid on Projects', d: 'Place competitive bids with rich profiles.' },
          { t: 'Showcase Profile', d: 'Portfolios, badges, and galleries.' },
        ].map((x, i) => (
          <motion.div key={x.t} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="card">
            <h3 className="font-semibold mb-2">{x.t}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">{x.d}</p>
          </motion.div>
        ))}
      </section>
    </div>
  )
}