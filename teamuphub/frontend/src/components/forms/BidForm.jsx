import { useState } from 'react'
import Button from '../ui/Button.jsx'
import Input from '../ui/Input.jsx'
import { useDispatch } from 'react-redux'
import { placeBidThunk } from '../../slices/bidsSlice.js'

export default function BidForm({ projectId }) {
  const [amount, setAmount] = useState('')
  const [message, setMessage] = useState('')
  const dispatch = useDispatch()

  const onSubmit = (e) => {
    e.preventDefault()
    dispatch(placeBidThunk({ projectId, amount: Number(amount), message }))
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <Input placeholder="Amount" type="number" value={amount} onChange={(e) => setAmount(e.target.value)} required />
      <textarea className="w-full rounded-xl border border-input bg-white/60 dark:bg-black/40 px-4 py-2" rows={3} placeholder="Message" value={message} onChange={(e) => setMessage(e.target.value)} />
      <Button type="submit">Place Bid</Button>
    </form>
  )
}