import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Card from '../components/ui/Card.jsx'
import Input from '../components/ui/Input.jsx'
import Button from '../components/ui/Button.jsx'
import { updateProfileThunk } from '../slices/profileSlice.js'

export default function Profile() {
  const { user } = useSelector((s) => s.auth)
  const [name, setName] = useState(user?.name || '')
  const [bio, setBio] = useState(user?.profile?.bio || '')
  const [skills, setSkills] = useState((user?.profile?.skills || []).join(','))
  const dispatch = useDispatch()

  const onSubmit = (e) => {
    e.preventDefault()
    dispatch(updateProfileThunk({ name, profile: { bio, skills: skills.split(',').map(s=>s.trim()) } }))
  }

  return (
    <div className="max-w-2xl">
      <Card>
        <h3 className="text-xl font-semibold mb-4">Edit Profile</h3>
        <form onSubmit={onSubmit} className="space-y-3">
          <Input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
          <textarea className="w-full rounded-xl border border-input bg-white/60 dark:bg-black/40 px-4 py-2" rows={4} placeholder="Bio" value={bio} onChange={(e) => setBio(e.target.value)} />
          <Input placeholder="Skills (comma)" value={skills} onChange={(e) => setSkills(e.target.value)} />
          <Button type="submit">Save</Button>
        </form>
      </Card>
    </div>
  )
}