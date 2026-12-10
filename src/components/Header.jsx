import { Link, NavLink } from 'react-router-dom'
import { useTheme } from '../hooks/useTheme'

export default function Header() {
  const { theme, toggleTheme } = useTheme()

  const linkStyle = ({ isActive }) =>
    `transition hover:text-blue-500 ${
      isActive ? 'text-blue-500 font-bold' : ''
    }`

  return (
    <header className="border-b border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-900">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-5">
        <Link
          to="/"
          className="text-2xl font-bold text-blue-600"
        >
          Arthur Cesar.
        </Link>

        <div className="flex items-center gap-5 text-sm font-medium text-gray-700 dark:text-gray-200">
          <NavLink to="/" className={linkStyle}>
            Início
          </NavLink>

          <NavLink to="/sobre" className={linkStyle}>
            Sobre
          </NavLink>

          <NavLink to="/projetos" className={linkStyle}>
            Projetos
          </NavLink>

          <button
            onClick={toggleTheme}
            className="rounded-lg bg-gray-100 px-3 py-2 dark:bg-gray-800"
            aria-label="Alternar tema"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </div>
      </nav>
    </header>
  )
}