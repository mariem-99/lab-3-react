import { useTheme } from '../contexts/ThemeContext'

export default function ThemeToggleButton() {
  const { theme, toggleTheme } = useTheme()

  return (
    <button className="toggle-btn" onClick={toggleTheme}>
      {theme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode'}
    </button>
  )
}