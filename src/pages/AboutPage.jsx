import useDocumentTitle from '../hooks/useDocumentTitle'
export default function AboutPage() {
  useDocumentTitle('About — Lab 3')
  return (
    <div className="page">
      <h1 className="page-title">About</h1>
      <p className="page-sub">Lab 3 Hooks, Context & Routing. Built with React + Vite.</p>
    </div>
  )
}