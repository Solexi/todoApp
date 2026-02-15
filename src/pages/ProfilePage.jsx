import { useMemo } from 'react'
import { CheckCircle2, CircleDashed, ListTodo, UserRound } from 'lucide-react'
import Seo from '../components/Seo'
import { useAuth } from '../hooks/useAuth'
import { useTodosQuery } from '../hooks/useTodos'
import { normalizeTodoList } from '../utils/todoHelpers'

function ProfilePage() {
  const { user } = useAuth()
  const { data, isLoading } = useTodosQuery(user)

  const stats = useMemo(() => {
    const todos = normalizeTodoList(data ?? [])
    const total = todos.length
    const completed = todos.filter((todo) => todo.normalizedCompleted).length
    const incomplete = total - completed

    return {
      total,
      completed,
      incomplete,
    }
  }, [data])

  return (
    <>
      <Seo title="Profile" description="View your authenticated user profile." />
      <section className="mx-auto max-w-4xl space-y-5" aria-labelledby="profile-heading">
        <div className="rounded-2xl border border-brand-100 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-100 text-brand-700">
              <UserRound className="h-7 w-7" aria-hidden="true" />
            </div>

            <div>
              <h2 id="profile-heading" className="text-2xl font-bold text-slate-900">
                {user?.name ?? user?.fullName ?? 'Todo User'}
              </h2>
              <p className="mt-1 text-sm text-slate-600">{user?.email ?? 'No email available'}</p>
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <article className="rounded-xl border border-brand-100 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-600">Total Todos</p>
              <ListTodo className="h-5 w-5 text-brand-700" aria-hidden="true" />
            </div>
            <p className="mt-3 text-2xl font-bold text-slate-900">{isLoading ? '...' : stats.total}</p>
          </article>

          <article className="rounded-xl border border-green-100 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-600">Completed</p>
              <CheckCircle2 className="h-5 w-5 text-green-600" aria-hidden="true" />
            </div>
            <p className="mt-3 text-2xl font-bold text-slate-900">{isLoading ? '...' : stats.completed}</p>
          </article>

          <article className="rounded-xl border border-amber-100 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-600">In Progress</p>
              <CircleDashed className="h-5 w-5 text-amber-600" aria-hidden="true" />
            </div>
            <p className="mt-3 text-2xl font-bold text-slate-900">{isLoading ? '...' : stats.incomplete}</p>
          </article>
        </div>
      </section>
    </>
  )
}

export default ProfilePage
