import { Link } from 'react-router-dom'
import useDocumentTitle from '../hooks/useDocumentTitle'
export default function NotFoundPage() {
  useDocumentTitle('404 Not Found — Lab 3')
  return (
    <div className="page center">
      <p className="error-code">404</p>
      <h1 className="page-title">Page Not Found</h1>
      <p className="page-sub">This route doesn't exist.</p>
      <Link className="page-link" to="/">Go Home</Link>
    </div>
  )
}