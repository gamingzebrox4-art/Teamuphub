import { motion } from 'framer-motion';

export default function GlassCard({ children, className = '' }) {
  return (
    <motion.div whileHover={{ y: -2 }} className={`glass rounded-2xl p-6 shadow-soft ${className}`}>
      {children}
    </motion.div>
  );
}