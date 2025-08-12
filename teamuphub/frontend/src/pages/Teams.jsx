import { useEffect, useState } from 'react'
import { useAppDispatch, useAppSelector } from '../store/hooks.js'
import { fetchTeamsThunk, selectAllTeams } from '../slices/teamsSlice.js'
import Card from '../components/ui/Card.jsx'
import Button from '../components/ui/Button.jsx'
import Modal from '../components/ui/Modal.jsx'
import TeamForm from '../components/forms/TeamForm.jsx'

export default function Teams() {
  const dispatch = useAppDispatch()
  const teams = useAppSelector(selectAllTeams)
  const { loading } = useAppSelector((s) => s.teams)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    dispatch(fetchTeamsThunk())
  }, [dispatch])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Discover Teams</h2>
        <Button onClick={() => setOpen(true)}>Create Team</Button>
      </div>
      {loading === 'pending' && <p>Loading...</p>}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {teams.map((t) => (
          <Card key={t.id}>
            <h3 className="font-semibold">{t.name}</h3>
            <p className="text-sm text-muted-foreground line-clamp-3">{t.description}</p>
            <div className="mt-2 flex gap-2 flex-wrap">
              {t.tags?.map((tag) => (
                <span key={tag} className="text-xs px-2 py-1 rounded-xl bg-purple-100 text-purple-700">#{tag}</span>
              ))}
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {t.roles?.map((r) => (
                <span key={r._id} className={`text-xs px-2 py-1 rounded-xl ${r.isOpen ? 'bg-green-100 text-green-700' : 'bg-gray-200 text-gray-600'}`}>{r.name}</span>
              ))}
            </div>
          </Card>
        ))}
      </div>
      <Modal open={open} onClose={() => setOpen(false)}>
        <h3 className="text-xl font-semibold mb-4">Create Team</h3>
        <TeamForm />
      </Modal>
    </div>
  )
}