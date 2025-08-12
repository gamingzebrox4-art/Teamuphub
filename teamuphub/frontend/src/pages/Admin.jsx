import useAuth from '../hooks/useAuth.js'

export default function Admin() {
  useAuth({ requireAdmin: true })
  return (
    <div>
      <h2 className="text-2xl font-bold">Admin Panel</h2>
      <p className="text-muted-foreground">Manage the platform.</p>
    </div>
  )
}