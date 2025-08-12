import { motion } from 'framer-motion';
import Button from '../components/ui/Button.jsx';
import { Link } from 'react-router-dom';

export default function Landing() {
  return (
    <div className="pt-12">
      <section className="text-center">
        <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-5xl md:text-6xl font-extrabold tracking-tight">
          Build, Join, and Win Together
        </motion.h1>
        <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
          TeamUpHub connects creators, developers, designers, and gamers to form top-tier teams and win freelance work.
        </p>
        <div className="mt-8 flex items-center justify-center gap-4">
          <Button aschild="true" className="bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500">
            <Link to="/teams">Explore Teams</Link>
          </Button>
          <Button aschild="true" variant="outline">
            <Link to="/projects">Browse Projects</Link>
          </Button>
        </div>
      </section>
      <section className="grid md:grid-cols-3 gap-6 mt-14">
        {['Create elite teams', 'Bid fast and fair', 'Showcase your profile'].map((t, i) => (
          <motion.div key={t} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="glass rounded-2xl p-6">
            <h3 className="font-semibold text-lg">{t}</h3>
            <p className="text-sm text-muted-foreground mt-2">Premium UX, real-time flows, and powerful team management.</p>
          </motion.div>
        ))}
      </section>
    </div>
  );
}