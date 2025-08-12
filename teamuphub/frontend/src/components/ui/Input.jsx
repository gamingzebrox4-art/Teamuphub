export default function Input({ className = '', ...props }) {
  return (
    <input className={`block w-full rounded-xl border border-input bg-white/60 dark:bg-black/40 px-4 py-2 focus:ring-2 focus:ring-primary outline-none ${className}`} {...props} />
  )
}