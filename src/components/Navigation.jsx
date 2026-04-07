import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import ThemeToggleButton from './ThemeToggleButton'

export default function Navigation() {
  const { user, logout } = useAuth()
  const { pathname } = useLocation()

  const linkClass = (path) =>
    `nav-link ${pathname === path ? 'active' : ''}`

  return (
    <nav className="navbar">
      <span className="nav-logo">⬡ Lab 3</span>
      <div className="nav-links">
        <Link className={linkClass('/')} to="/">Home</Link>
        <Link className={linkClass('/about')} to="/about">About</Link>
        <Link className={linkClass('/profile')} to="/profile">Profile</Link>
        <Link className={linkClass('/login')} to="/login">
          {user ? `Hello, ${user.name}` : 'Login'}
        </Link>
        {user && (
          <button className="btn btn-sm" onClick={logout}>Logout</button>
        )}
      </div>
      <ThemeToggleButton />
    </nav>
  )
}