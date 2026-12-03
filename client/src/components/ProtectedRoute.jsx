import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function ProtectedRoute() {
  const { user, loading } = useAuth()
  if (loading) return <div className="auth-screen"><div className="loading">Loading...</div></div>
  if (!user || user.role !== 'ADMIN') return <Navigate to="/admin/login" replace />
  return <Outlet />
}
