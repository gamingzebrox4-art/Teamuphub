import { useState } from 'react'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { requestOtp, verifyOtp, login } from '../slices/authSlice'

export default function Auth() {
  const dispatch = useAppDispatch()
  const { loading, error, user } = useAppSelector((s) => s.auth)
  const [mode, setMode] = useState('otp')
  const [form, setForm] = useState({ email: '', phone: '', otp: '', name: '', password: '' })
  const [userId, setUserId] = useState(null)

  const handleRequestOtp = async () => {
    const res = await dispatch(requestOtp({ email: form.email || undefined, phone: form.phone || undefined }))
    if (res.meta.requestStatus === 'fulfilled') setUserId(res.payload.userId)
  }

  const handleVerifyOtp = () => {
    dispatch(verifyOtp({ userId, otp: form.otp, name: form.name, password: form.password }))
  }

  const handleLoginPassword = () => {
    dispatch(login({ email: form.email, password: form.password }))
  }

  return (
    <div className="grid md:grid-cols-2 gap-8 items-start">
      <div className="card">
        <div className="flex gap-2 mb-4">
          <button className={`btn-primary ${mode==='otp'?'':''}`} onClick={() => setMode('otp')}>OTP</button>
          <button className={`btn-primary from-purple-500 to-pink-500 ${mode==='password'?'':''}`} onClick={() => setMode('password')}>Password</button>
        </div>
        {mode === 'otp' ? (
          <div className="space-y-3">
            <input placeholder="Email" className="w-full glass px-4 py-3" value={form.email} onChange={(e)=>setForm({...form,email:e.target.value})} />
            <input placeholder="Phone" className="w-full glass px-4 py-3" value={form.phone} onChange={(e)=>setForm({...form,phone:e.target.value})} />
            {userId ? (
              <>
                <input placeholder="Name" className="w-full glass px-4 py-3" value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})} />
                <input placeholder="Password (optional)" type="password" className="w-full glass px-4 py-3" value={form.password} onChange={(e)=>setForm({...form,password:e.target.value})} />
                <input placeholder="OTP" className="w-full glass px-4 py-3" value={form.otp} onChange={(e)=>setForm({...form,otp:e.target.value})} />
                <button className="btn-primary" onClick={handleVerifyOtp} disabled={loading}>Verify OTP</button>
              </>
            ) : (
              <button className="btn-primary" onClick={handleRequestOtp} disabled={loading}>Request OTP</button>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            <input placeholder="Email" className="w-full glass px-4 py-3" value={form.email} onChange={(e)=>setForm({...form,email:e.target.value})} />
            <input placeholder="Password" type="password" className="w-full glass px-4 py-3" value={form.password} onChange={(e)=>setForm({...form,password:e.target.value})} />
            <button className="btn-primary" onClick={handleLoginPassword} disabled={loading}>Login</button>
          </div>
        )}
        {error && <p className="text-red-400 mt-3 text-sm">{error}</p>}
      </div>
      <div className="card">
        <h3 className="font-semibold mb-2">Why TeamUpHub?</h3>
        <p className="text-sm text-gray-600 dark:text-gray-300">OTP login, premium profile, team roles, bids, and more. Secure with HttpOnly JWT cookies.</p>
      </div>
    </div>
  )
}