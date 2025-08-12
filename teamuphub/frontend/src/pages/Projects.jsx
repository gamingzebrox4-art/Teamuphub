import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProjectsThunk, selectAllProjects } from '../slices/projectsSlice.js'
import Card from '../components/ui/Card.jsx'
import Button from '../components/ui/Button.jsx'
import Modal from '../components/ui/Modal.jsx'
import ProjectForm from '../components/forms/ProjectForm.jsx'
import BidForm from '../components/forms/BidForm.jsx'

export default function Projects() {
  const dispatch = useDispatch()
  const projects = useSelector(selectAllProjects)
  const { loading } = useSelector((s) => s.projects)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    dispatch(fetchProjectsThunk())
  }, [dispatch])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Freelance Projects</h2>
        <Button onClick={() => setOpen(true)}>Post Project</Button>
      </div>
      {loading === 'pending' && <p>Loading...</p>}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p) => (
          <Card key={p.id}>
            <h3 className="font-semibold">{p.title}</h3>
            <p className="text-sm text-muted-foreground line-clamp-3">{p.description}</p>
            <div className="mt-2 text-xs text-muted-foreground">Budget: ${p.budgetMin || 0} - ${p.budgetMax || 0}</div>
            <div className="mt-2 text-xs text-muted-foreground">Deadline: {p.deadline ? new Date(p.deadline).toLocaleDateString() : 'N/A'}</div>
            <div className="mt-3 flex flex-wrap gap-2">
              {p.skills?.map((s) => (
                <span key={s} className="text-xs px-2 py-1 rounded-xl bg-blue-100 text-blue-700">{s}</span>
              ))}
            </div>
            <div className="mt-4">
              <BidForm projectId={p.id} />
            </div>
          </Card>
        ))}
      </div>
      <Modal open={open} onClose={() => setOpen(false)}>
        <h3 className="text-xl font-semibold mb-4">Post a Project</h3>
        <ProjectForm />
      </Modal>
    </div>
  )
}