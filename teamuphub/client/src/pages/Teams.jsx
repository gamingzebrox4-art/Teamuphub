import { useEffect, useState } from 'react'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { fetchTeams, teamsSelectors, createTeam, applyToTeam } from '../slices/teamsSlice'

export default function Teams() {
  const dispatch = useAppDispatch()
  const [q, setQ] = useState('')
  const [tag, setTag] = useState('')
  const [newTeam, setNewTeam] = useState({ name: '', description: '', tags: '' })
  const teams = useAppSelector(teamsSelectors.selectAll)
  const { loading } = useAppSelector((s) => s.teams)

  useEffect(() => { dispatch(fetchTeams({ q, tag })) }, [dispatch, q, tag])

  const handleCreate = () => {
    const tags = newTeam.tags.split(',').map((t)=>t.trim()).filter(Boolean)
    dispatch(createTeam({ ...newTeam, tags }))
    setNewTeam({ name:'', description:'', tags:'' })
  }

  return (
    <div className="space-y-6">
      <div className="glass p-4 grid md:grid-cols-3 gap-3">
        <input className="glass px-4 py-2" placeholder="Search..." value={q} onChange={(e)=>setQ(e.target.value)} />
        <input className="glass px-4 py-2" placeholder="Filter by tag" value={tag} onChange={(e)=>setTag(e.target.value)} />
        <div className="text-sm text-gray-600 dark:text-gray-300 flex items-center">{loading ? 'Loading...' : `${teams.length} results`}</div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {teams.map((t) => (
          <div key={t._id} className="card">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold">{t.name}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">{t.description}</p>
              </div>
              {t.optimisticApplied ? <span className="text-xs text-brand-400">Applying...</span> : t.hasApplied ? <span className="text-xs text-gray-400">Applied</span> : null}
            </div>
            <div className="mt-3 flex flex-wrap gap-1">
              {t.tags?.map((g) => <span key={g} className="text-xs px-2 py-1 rounded-full bg-brand-500/10 text-brand-300">#{g}</span>)}
            </div>
            <div className="mt-4">
              <button className="btn-primary" onClick={() => dispatch(applyToTeam({ teamId: t._id, roleName: 'Member', message: 'Excited to join!' }))}>Apply</button>
            </div>
          </div>
        ))}
      </div>

      <div className="card">
        <h3 className="font-semibold mb-2">Create Team</h3>
        <div className="grid md:grid-cols-3 gap-3">
          <input className="glass px-4 py-2" placeholder="Name" value={newTeam.name} onChange={(e)=>setNewTeam({...newTeam,name:e.target.value})} />
          <input className="glass px-4 py-2" placeholder="Description" value={newTeam.description} onChange={(e)=>setNewTeam({...newTeam,description:e.target.value})} />
          <input className="glass px-4 py-2" placeholder="Tags (comma separated)" value={newTeam.tags} onChange={(e)=>setNewTeam({...newTeam,tags:e.target.value})} />
        </div>
        <button className="btn-primary mt-3" onClick={handleCreate}>Create</button>
      </div>
    </div>
  )
}