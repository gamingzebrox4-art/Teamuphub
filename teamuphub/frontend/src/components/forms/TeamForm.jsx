import { useState } from 'react'
import Button from '../ui/Button.jsx'
import Input from '../ui/Input.jsx'
import { useDispatch } from 'react-redux'
import { createTeamThunk } from '../../slices/teamsSlice.js'

export default function TeamForm() {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [roleName, setRoleName] = useState('Frontend Engineer')
  const [roleSkills, setRoleSkills] = useState('react,css')
  const dispatch = useDispatch()

  const onSubmit = (e) => {
    e.preventDefault()
    const roles = [{ name: roleName, skills: roleSkills.split(',').map(s=>s.trim()) }]
    dispatch(createTeamThunk({ name, description, roles }))
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <Input placeholder="Team Name" value={name} onChange={(e) => setName(e.target.value)} required />
      <textarea className="w-full rounded-xl border border-input bg-white/60 dark:bg-black/40 px-4 py-2" rows={3} placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
      <div className="grid grid-cols-2 gap-3">
        <Input placeholder="Role Name" value={roleName} onChange={(e) => setRoleName(e.target.value)} />
        <Input placeholder="Role Skills" value={roleSkills} onChange={(e) => setRoleSkills(e.target.value)} />
      </div>
      <Button type="submit">Create Team</Button>
    </form>
  )
}