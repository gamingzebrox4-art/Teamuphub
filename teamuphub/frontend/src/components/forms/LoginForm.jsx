import { useState } from 'react'
import Button from '../ui/Button.jsx'
import Input from '../ui/Input.jsx'
import { useDispatch, useSelector } from 'react-redux'
import { loginThunk, googleSignInThunk } from '../../slices/authSlice.js'
import { motion } from 'framer-motion'

export default function LoginForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const dispatch = useDispatch()
  const { loading } = useSelector((s) => s.auth)

  const onSubmit = (e) => {
    e.preventDefault()
    dispatch(loginThunk({ email, password }))
  }

  return (
    <motion.form onSubmit={onSubmit} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
      <Input placeholder="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      <Input placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
      <div className="flex gap-3">
        <Button type="submit" disabled={loading}>Sign In</Button>
        <Button type="button" variant="secondary" onClick={() => dispatch(googleSignInThunk())}>Google Sign-In</Button>
      </div>
    </motion.form>
  )
}