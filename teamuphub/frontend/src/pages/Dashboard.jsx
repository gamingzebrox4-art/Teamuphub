import useAuth from '../hooks/useAuth.js'
import Card from '../components/ui/Card.jsx'
import { useSelector } from 'react-redux'

export default function Dashboard() {
  useAuth()
  const { user } = useSelector((s) => s.auth)
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Welcome back, {user?.name}</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <h3 className="font-semibold mb-2">Your Teams</h3>
          <p className="text-sm text-muted-foreground">Manage your team roles and invites.</p>
        </Card>
        <Card>
          <h3 className="font-semibold mb-2">Your Projects</h3>
          <p className="text-sm text-muted-foreground">Track your freelance projects and bids.</p>
        </Card>
        <Card>
          <h3 className="font-semibold mb-2">Profile</h3>
          <p className="text-sm text-muted-foreground">Showcase your work, skills, and badges.</p>
        </Card>
      </div>
    </div>
  )
}