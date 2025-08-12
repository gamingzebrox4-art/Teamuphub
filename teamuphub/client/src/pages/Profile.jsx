import { useEffect, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { fetchMyProfile, updateMyProfile } from '../slices/profileSlice'

export default function Profile() {
  const dispatch = useAppDispatch()
  const { data } = useAppSelector((s) => s.profile)
  const [form, setForm] = useState({ name: '', headline: '', bio: '', skills: '', avatarUrl: '' })

  useEffect(() => { dispatch(fetchMyProfile()) }, [dispatch])
  useEffect(() => { if (data) setForm({ name: data.name || '', headline: data.headline || '', bio: data.bio || '', skills: (data.skills||[]).join(','), avatarUrl: data.avatarUrl || '' }) }, [data])

  const onDrop = (accepted) => {
    const file = accepted[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => setForm((f) => ({ ...f, avatarUrl: reader.result }))
    reader.readAsDataURL(file)
  }
  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop, accept: { 'image/*': [] } })

  const handleSave = () => {
    const skills = form.skills.split(',').map((s)=>s.trim()).filter(Boolean)
    dispatch(updateMyProfile({ ...form, skills }))
  }

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="card">
        <div {...getRootProps()} className={`aspect-square rounded-3xl border-2 border-dashed flex items-center justify-center cursor-pointer ${isDragActive?'border-brand-500':'border-white/30'}`}>
          <input {...getInputProps()} />
          {form.avatarUrl ? (
            <img src={form.avatarUrl} alt="avatar" className="w-full h-full object-cover rounded-3xl" />
          ) : (
            <span className="text-sm text-gray-400">Drag & drop avatar</span>
          )}
        </div>
      </div>
      <div className="card space-y-3">
        <input className="glass px-4 py-3 w-full" placeholder="Name" value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})} />
        <input className="glass px-4 py-3 w-full" placeholder="Headline" value={form.headline} onChange={(e)=>setForm({...form,headline:e.target.value})} />
        <textarea className="glass px-4 py-3 w-full" placeholder="Bio" rows={4} value={form.bio} onChange={(e)=>setForm({...form,bio:e.target.value})} />
        <input className="glass px-4 py-3 w-full" placeholder="Skills (comma separated)" value={form.skills} onChange={(e)=>setForm({...form,skills:e.target.value})} />
        <button className="btn-primary" onClick={handleSave}>Save</button>
      </div>
    </div>
  )
}