export default function Card({ className = '', children }) {
  return (
    <div className={`glass rounded-3xl p-6 shadow-glass ${className}`}>{children}</div>
  )
}