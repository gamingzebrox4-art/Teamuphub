import { useSelector } from 'react-redux'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function useAuth({ requireAdmin = false } = {}) {
  const navigate = useNavigate()
  const { isAuthenticated, user } = useSelector((s) => s.auth)

  useEffect(() => {
    if (!isAuthenticated) navigate('/auth')
    if (requireAdmin && user?.role !== 'admin') navigate('/')
  }, [isAuthenticated, user, requireAdmin, navigate])

  return { isAuthenticated, user }
}