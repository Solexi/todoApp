import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

function linkClasses({ isActive }) {
  return isActive
    ? 'block w-full rounded-md bg-brand-600 px-3 py-2 text-center text-sm font-medium text-white'
    : 'block w-full rounded-md px-3 py-2 text-center text-sm font-medium text-slate-700 hover:bg-brand-100'
}

function AppLayout() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  async function handleLogout() {
    await logout()
    setIsMobileMenuOpen(false)
    navigate('/login', { replace: true })
  }

  function handleNavClick() {
    setIsMobileMenuOpen(false)
  }

  return (
    <div className="min-h-screen bg-brand-50 text-slate-900">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded focus:bg-white focus:px-3 focus:py-2">
        Skip to main content
      </a>
      <header className="border-b border-brand-100 bg-white">
        <nav aria-label="Main navigation" className="mx-auto w-full max-w-6xl px-4 py-4">
          <div className="flex w-full items-start justify-between gap-3">
            <div className="w-full sm:w-auto">
              <h1 className="logo-playful text-2xl leading-none text-brand-700" aria-label="TODOS">
                <span className="uppercase">T</span>
                <span className="uppercase">ODOS</span>
              </h1>
              <p className="text-xs text-slate-500">Signed in as {user?.email ?? 'User'}</p>
            </div>

            <ul className="hidden items-center gap-2 sm:flex sm:flex-wrap sm:justify-end">
              <li>
                <NavLink to="/todos" className={linkClasses} onClick={handleNavClick}>
                  Todos
                </NavLink>
              </li>
              <li>
                <NavLink to="/profile" className={linkClasses} onClick={handleNavClick}>
                  Profile
                </NavLink>
              </li>
              <li>
                <NavLink to="/error-test" className={linkClasses} onClick={handleNavClick}>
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

            <button
              type="button"
              className="inline-flex rounded-md border border-slate-300 p-2 text-slate-700 hover:bg-slate-100 sm:hidden"
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-nav-links"
              onClick={() => setIsMobileMenuOpen((value) => !value)}
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>

          <ul
            id="mobile-nav-links"
            className={`${isMobileMenuOpen ? 'mt-4 flex' : 'hidden'} w-full flex-col gap-2 rounded-xl border border-brand-100 bg-brand-50 p-3 sm:hidden`}
          >
            <li className="w-full">
              <NavLink to="/todos" className={linkClasses} onClick={handleNavClick}>
                Todos
              </NavLink>
            </li>
            <li className="w-full">
              <NavLink to="/profile" className={linkClasses} onClick={handleNavClick}>
                Profile
              </NavLink>
            </li>
            <li className="w-full">
              <NavLink to="/error-test" className={linkClasses} onClick={handleNavClick}>
                Error Test
              </NavLink>
            </li>
            <li className="w-full">
              <button
                type="button"
                onClick={handleLogout}
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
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
