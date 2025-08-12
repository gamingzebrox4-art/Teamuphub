import { useEffect, useState } from 'react'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { fetchProjects, projectsSelectors, createProject, placeBid } from '../slices/projectsSlice'

export default function Projects() {
  const dispatch = useAppDispatch()
  const [q, setQ] = useState('')
  const [skill, setSkill] = useState('')
  const [newProject, setNewProject] = useState({ title: '', description: '', skills: '' })
  const projects = useAppSelector(projectsSelectors.selectAll)
  const { loading } = useAppSelector((s) => s.projects)

  useEffect(() => { dispatch(fetchProjects({ q, skill })) }, [dispatch, q, skill])

  const handleCreate = () => {
    const skills = newProject.skills.split(',').map((t)=>t.trim()).filter(Boolean)
    dispatch(createProject({ ...newProject, skills }))
    setNewProject({ title:'', description:'', skills:'' })
  }

  return (
    <div className="space-y-6">
      <div className="glass p-4 grid md:grid-cols-3 gap-3">
        <input className="glass px-4 py-2" placeholder="Search..." value={q} onChange={(e)=>setQ(e.target.value)} />
        <input className="glass px-4 py-2" placeholder="Filter by skill" value={skill} onChange={(e)=>setSkill(e.target.value)} />
        <div className="text-sm text-gray-600 dark:text-gray-300 flex items-center">{loading ? 'Loading...' : `${projects.length} results`}</div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {projects.map((p) => (
          <div key={p._id} className="card">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold">{p.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">{p.description}</p>
              </div>
              {p.optimisticBid ? <span className="text-xs text-brand-400">Bidding...</span> : null}
            </div>
            <div className="mt-3 flex flex-wrap gap-1">
              {p.skills?.map((g) => <span key={g} className="text-xs px-2 py-1 rounded-full bg-brand-500/10 text-brand-300">#{g}</span>)}
            </div>
            <div className="mt-4">
              <button className="btn-primary" onClick={() => dispatch(placeBid({ projectId: p._id, amount: 500, message: 'I can deliver in 5 days' }))}>Place Bid</button>
            </div>
          </div>
        ))}
      </div>

      <div className="card">
        <h3 className="font-semibold mb-2">Post Project</h3>
        <div className="grid md:grid-cols-3 gap-3">
          <input className="glass px-4 py-2" placeholder="Title" value={newProject.title} onChange={(e)=>setNewProject({...newProject,title:e.target.value})} />
          <input className="glass px-4 py-2" placeholder="Description" value={newProject.description} onChange={(e)=>setNewProject({...newProject,description:e.target.value})} />
          <input className="glass px-4 py-2" placeholder="Skills (comma separated)" value={newProject.skills} onChange={(e)=>setNewProject({...newProject,skills:e.target.value})} />
        </div>
        <button className="btn-primary mt-3" onClick={handleCreate}>Post</button>
      </div>
    </div>
  )
}