import { useState } from 'react'
import Card from '../components/ui/Card.jsx'
import LoginForm from '../components/forms/LoginForm.jsx'
import SignupForm from '../components/forms/SignupForm.jsx'

export default function Auth() {
  const [tab, setTab] = useState('login')
  return (
    <div className="max-w-3xl mx-auto">
      <Card>
        <div className="flex gap-6 border-b border-border mb-6">
          <button className={`pb-3 ${tab==='login' ? 'text-primary border-b-2 border-primary' : 'text-muted-foreground'}`} onClick={() => setTab('login')}>Login</button>
          <button className={`pb-3 ${tab==='signup' ? 'text-primary border-b-2 border-primary' : 'text-muted-foreground'}`} onClick={() => setTab('signup')}>Sign Up</button>
        </div>
        {tab === 'login' ? <LoginForm /> : <SignupForm />}
      </Card>
    </div>
  )
}