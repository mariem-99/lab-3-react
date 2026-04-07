import { useTheme } from '../contexts/ThemeContext'

export default function ThemedHeader() {
  const { theme } = useTheme()

  return (
    <header className={`themed-header ${theme}`}>
      <span className="logo">⬡ Lab 3</span>
      <p className="subtitle">React Hooks & Context</p>
    </header>
  )
}