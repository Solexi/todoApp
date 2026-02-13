import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import SpinnerLoader from './SpinnerLoader'

function PublicOnlyRoute() {
  const { isAuthenticated, authReady } = useAuth()

  if (!authReady) {
    return (
      <main className="mx-auto flex min-h-[60vh] max-w-4xl items-center justify-center px-4 py-10">
        <div className="rounded-xl border border-brand-100 bg-white px-6 py-4 shadow-sm">
          <SpinnerLoader label="Checking authentication..." size="sm" />
        </div>
      </main>
    )
  }

  if (isAuthenticated) {
    return <Navigate to="/todos" replace />
  }

  return <Outlet />
}

export default PublicOnlyRoute
