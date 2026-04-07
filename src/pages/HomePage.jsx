import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import useDocumentTitle from '../hooks/useDocumentTitle'
export default function HomePage() {
  const { user } = useAuth()
  useDocumentTitle('Home — Lab 3')
  return (
    
    <div className="page">
      <h1 className="page-title">Welcome Home</h1>
      <p className="page-sub">
        {user ? `You're logged in as ${user.name}.` : 'You are not logged in.'}
      </p>
      <div className="link-group">
        <Link className="page-link" to="/users/1">View User 1</Link>
        <Link className="page-link" to="/users/2">View User 2</Link>
        <Link className="page-link" to="/users/3">View User 3</Link>
      </div>
    </div>
  )
}