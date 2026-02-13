import { NavLink, Outlet } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

function linkClasses({ isActive }) {
  return isActive
    ? 'rounded-md bg-brand-600 px-3 py-2 text-sm font-medium text-white'
    : 'rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-brand-100'
}

function AppLayout() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  async function handleLogout() {
    await logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="min-h-screen bg-brand-50 text-slate-900">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded focus:bg-white focus:px-3 focus:py-2">
        Skip to main content
      </a>
      <header className="border-b border-brand-100 bg-white">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4"
        >
          <div>
            <h1 className="logo-playful text-2xl leading-none text-brand-700" aria-label="TODOS">
              <span className="uppercase">T</span>
              <span className="uppercase">ODOS</span>
            </h1>
            <p className="text-xs text-slate-500">Signed in as {user?.email ?? 'User'}</p>
          </div>
          <ul className="flex items-center gap-2">
            <li>
              <NavLink to="/todos" className={linkClasses}>
                Todos
              </NavLink>
            </li>
            <li>
              <NavLink to="/profile" className={linkClasses}>
                Profile
              </NavLink>
            </li>
            <li>
              <NavLink to="/error-test" className={linkClasses}>
                Error Test
              </NavLink>
            </li>
            <li>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
              >
                Logout
              </button>
            </li>
          </ul>
        </nav>
      </header>
      <main id="main-content" className="mx-auto w-full max-w-6xl px-4 py-6">
        <Outlet />
      </main>
    </div>
  )
}

export default AppLayout
