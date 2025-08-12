import { useState, useCallback } from 'react'
import { useDispatch } from 'react-redux'
import Button from '../ui/Button.jsx'
import Input from '../ui/Input.jsx'
import { useDropzone } from 'react-dropzone'
import api from '../../api/axios.js'
import { createProjectThunk } from '../../slices/projectsSlice.js'

export default function ProjectForm() {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [skills, setSkills] = useState('react,tailwind')
  const [budgetMin, setBudgetMin] = useState('')
  const [budgetMax, setBudgetMax] = useState('')
  const [attachments, setAttachments] = useState([])
  const dispatch = useDispatch()

  const onDrop = useCallback(async (acceptedFiles) => {
    const urls = []
    for (const file of acceptedFiles) {
      const form = new FormData()
      form.append('image', file)
      const { data } = await api.post('/upload/image', form, { headers: { 'Content-Type': 'multipart/form-data' } })
      urls.push(data.url)
    }
    setAttachments((prev) => [...prev, ...urls])
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop })

  const onSubmit = (e) => {
    e.preventDefault()
    dispatch(createProjectThunk({ title, description, skills: skills.split(',').map(s=>s.trim()), budgetMin: Number(budgetMin), budgetMax: Number(budgetMax), attachments }))
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <Input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
      <textarea className="w-full rounded-xl border border-input bg-white/60 dark:bg-black/40 px-4 py-2" rows={4} placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
      <Input placeholder="Skills (comma separated)" value={skills} onChange={(e) => setSkills(e.target.value)} />
      <div className="grid grid-cols-2 gap-3">
        <Input placeholder="Min Budget" type="number" value={budgetMin} onChange={(e) => setBudgetMin(e.target.value)} />
        <Input placeholder="Max Budget" type="number" value={budgetMax} onChange={(e) => setBudgetMax(e.target.value)} />
      </div>
      <div {...getRootProps()} className={`border-2 border-dashed rounded-2xl p-6 text-center ${isDragActive ? 'border-primary' : 'border-border'}`}>
        <input {...getInputProps()} />
        <p>Drag and drop attachments here, or click to select</p>
      </div>
      <div className="flex gap-2 flex-wrap">
        {attachments.map((url) => (
          <img key={url} src={url} alt="attachment" className="w-24 h-24 object-cover rounded-xl" />
        ))}
      </div>
      <Button type="submit">Create Project</Button>
    </form>
  )
}