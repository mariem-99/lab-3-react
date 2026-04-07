import { useParams, Link } from 'react-router-dom'
import useDocumentTitle from '../hooks/useDocumentTitle'
const mockUsers = {
  1: 'Alice Johnson',
  2: 'Bob Smith',
  3: 'Carol White',
}

export default function UserDetailPage() {
  const { id } = useParams()
  const name = mockUsers[id] || 'Unknown User'
  useDocumentTitle(`User ${id} — Lab 3`)

  return (
    <div className="page">
      <Link className="back-link" to="/">← Back</Link>
      <h1 className="page-title">User #{id}</h1>
      <div className="themed-card">
        <p className="card-title">{name}</p>
        <p className="card-body">User ID: {id}</p>
      </div>
    </div>
  )
}