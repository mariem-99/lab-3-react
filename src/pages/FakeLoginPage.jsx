import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import useDocumentTitle from '../hooks/useDocumentTitle'
export default function FakeLoginPage() {
  const { user, login, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogin = () => {
    login()
    navigate('/profile')
  }
  useDocumentTitle('Login — Lab 3')
  return (
    <div className="page">
      <h1 className="page-title">Login</h1>
      {user ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' }}>
          <p className="page-sub">You are already logged in as <strong>{user.name}</strong>.</p>
          <button className="btn btn-danger" onClick={logout}>Logout</button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' }}>
          <p className="page-sub">Click below to log in as Mariem.</p>
          <button className="btn btn-primary" onClick={handleLogin}>Login</button>
        </div>
      )}
    </div>
  )
}