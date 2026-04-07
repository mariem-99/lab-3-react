import { useAuth } from '../contexts/AuthContext'
import useDocumentTitle from '../hooks/useDocumentTitle'
export default function ProfilePage() {
  const { user } = useAuth()
  useDocumentTitle('Profile — Lab 3')
  return (
    <div className="page">
      <h1 className="page-title">Profile</h1>
      {user ? (
        <div className="profile-card">
          <div className="avatar">{user.name[0]}</div>
          <div>
            <p className="profile-name">{user.name}</p>
            <p className="profile-email">{user.email}</p>
          </div>
        </div>
      ) : (
        <p className="page-sub">Please log in to see your profile.</p>
      )}
    </div>
  )
}