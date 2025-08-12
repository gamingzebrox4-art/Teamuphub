import { useEffect, useState } from 'react'
import axios from 'axios'

axios.defaults.withCredentials = true
const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

export default function AdminPanel() {
  const [stats, setStats] = useState(null)
  const [error, setError] = useState(null)
  useEffect(() => {
    axios.get(`${API}/admin/stats`).then((r)=>setStats(r.data)).catch((e)=>setError('Forbidden or not admin'))
  }, [])

  return (
    <div className="card">
      <h3 className="font-semibold mb-2">Admin Stats</h3>
      {stats ? (
        <div className="grid grid-cols-3 gap-4">
          <div className="glass p-4"><div className="text-sm text-gray-400">Users</div><div className="text-2xl font-bold">{stats.users}</div></div>
          <div className="glass p-4"><div className="text-sm text-gray-400">Teams</div><div className="text-2xl font-bold">{stats.teams}</div></div>
          <div className="glass p-4"><div className="text-sm text-gray-400">Projects</div><div className="text-2xl font-bold">{stats.projects}</div></div>
        </div>
      ) : error ? <p className="text-sm text-red-400">{error}</p> : <p className="text-sm text-gray-400">Loading...</p>}
    </div>
  )
}