import { useState } from 'react'
import Button from '../ui/Button.jsx'
import Input from '../ui/Input.jsx'
import { useDispatch, useSelector } from 'react-redux'
import { requestOtpThunk, verifyOtpThunk, signupWithOtpThunk } from '../../slices/authSlice.js'

export default function SignupForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [code, setCode] = useState('')
  const [step, setStep] = useState(1)
  const dispatch = useDispatch()
  const { loading, otpSession } = useSelector((s) => s.auth)

  const request = (e) => {
    e.preventDefault()
    dispatch(requestOtpThunk({ target: email || phone, purpose: 'signup' })).then(() => setStep(2))
  }

  const verify = (e) => {
    e.preventDefault()
    dispatch(verifyOtpThunk({ target: email || phone, purpose: 'signup', code })).unwrap().then(() => setStep(3))
  }

  const signup = (e) => {
    e.preventDefault()
    dispatch(signupWithOtpThunk({ otpSession, name, email, phone, password }))
  }

  return (
    <div className="space-y-4">
      {step === 1 && (
        <form onSubmit={request} className="space-y-3">
          <Input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
          <Input placeholder="Email (or leave blank to use phone)" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <Input placeholder="Phone (optional)" value={phone} onChange={(e) => setPhone(e.target.value)} />
          <Button type="submit" disabled={loading}>Send OTP</Button>
        </form>
      )}
      {step === 2 && (
        <form onSubmit={verify} className="space-y-3">
          <Input placeholder="Enter OTP" value={code} onChange={(e) => setCode(e.target.value)} required />
          <Button type="submit" disabled={loading}>Verify OTP</Button>
        </form>
      )}
      {step === 3 && (
        <form onSubmit={signup} className="space-y-3">
          <Input placeholder="Set Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          <Button type="submit" disabled={loading}>Create Account</Button>
        </form>
      )}
    </div>
  )
}