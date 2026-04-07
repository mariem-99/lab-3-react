import { useTheme } from '../contexts/ThemeContext'

export default function ThemedCard({ title, children }) {
  const { theme } = useTheme()

  return (
    <div className={`themed-card ${theme}`}>
      <h3 className="card-title">{title}</h3>
      <div className="card-body">{children}</div>
    </div>
  )
}