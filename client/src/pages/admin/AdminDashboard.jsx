import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export default function AdminDashboard() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const handleLogout = async () => {
    await logout()
    navigate('/admin/login', { replace: true })
  }
  return (
    <main className="dashboard">
      <header>
        <div><p className="brand-name">Angaar Labs</p><h1>Admin dashboard</h1></div>
        <button type="button" onClick={handleLogout}>Logout</button>
      </header>
      <section><h2>Welcome, {user?.name}</h2><p>Authenticated admin session is active.</p></section>
    </main>
  )
}
