import { useSelector } from 'react-redux';
import GlassCard from '../components/GlassCard.jsx';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const user = useSelector((s) => s.auth.user);
  return (
    <div>
      <h2 className="text-2xl font-bold">Dashboard</h2>
      <p className="text-muted-foreground">Welcome back, {user?.name}</p>
      <div className="grid md:grid-cols-3 gap-4 mt-6">
        <GlassCard>
          <h3 className="font-semibold">Teams</h3>
          <p className="text-sm text-muted-foreground">Create and manage your teams.</p>
          <Link className="text-primary" to="/teams">Open</Link>
        </GlassCard>
        <GlassCard>
          <h3 className="font-semibold">Projects</h3>
          <p className="text-sm text-muted-foreground">Bid and track freelance projects.</p>
          <Link className="text-primary" to="/projects">Open</Link>
        </GlassCard>
        <GlassCard>
          <h3 className="font-semibold">Profile</h3>
          <p className="text-sm text-muted-foreground">Update your portfolio and skills.</p>
          <Link className="text-primary" to="/profile">Open</Link>
        </GlassCard>
      </div>
    </div>
  );
}