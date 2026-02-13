import { CalendarCheck2, Clock3 } from 'lucide-react'
import { useParams } from 'react-router-dom'
import Seo from '../components/Seo'
import SpinnerLoader from '../components/SpinnerLoader'
import { useTodoDetailsQuery } from '../hooks/useTodos'
import { getTodoCompleted, getTodoDescription, getTodoTitle } from '../utils/todoHelpers'

function formatDate(value) {
  if (!value) {
    return 'Not available'
  }

  const parsedDate = new Date(value)

  if (Number.isNaN(parsedDate.getTime())) {
    return 'Not available'
  }

  return new Intl.DateTimeFormat('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(parsedDate)
}

function TodoDetailsPage() {
  const { id } = useParams()
  const { data, isLoading, isError, error } = useTodoDetailsQuery(id)

  if (isLoading) {
    return (
      <section aria-live="polite">
        <h2 className="text-lg font-semibold text-slate-900">Todo Details</h2>
        <div className="mt-3 rounded-lg border border-brand-100 bg-brand-50 p-4">
          <SpinnerLoader label="Loading todo details..." size="sm" />
        </div>
      </section>
    )
  }

  if (isError) {
    return (
      <section role="alert">
        <h2 className="text-lg font-semibold text-slate-900">Todo Details</h2>
        <p className="mt-3 text-sm text-red-700">Unable to load this todo: {error?.message ?? 'Unknown error'}</p>
      </section>
    )
  }

  const title = getTodoTitle(data)
  const description = getTodoDescription(data)
  const completed = getTodoCompleted(data)
  const createdAt = formatDate(data?.createdAt)
  const completedAt = formatDate(data?.completedAt)

  return (
    <>
      <Seo title={`Todo ${id}`} description={`Details for todo ${title}.`} />
      <section aria-labelledby="todo-details-heading">
        <h2 id="todo-details-heading" className="text-base font-semibold text-slate-900">
          Todo Details
        </h2>
        <div className="mt-3 rounded-xl border border-brand-100 bg-gradient-to-br from-brand-50/80 to-white p-4 shadow-sm">
          <p className="text-lg font-semibold text-slate-900">{title}</p>

          <div className="mt-2 inline-flex rounded-full border border-brand-200 bg-white px-3 py-1 text-xs font-semibold tracking-wide text-brand-700">
            {completed ? 'Completed' : 'In Progress'}
          </div>

          <p className="mt-4 text-sm leading-6 text-slate-700">{description}</p>

          <dl className="mt-5 grid gap-3 rounded-lg border border-slate-200 bg-white p-3">
            <div className="flex items-start gap-2">
              <Clock3 className="mt-0.5 h-4 w-4 text-brand-700" aria-hidden="true" />
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">Date Added</dt>
                <dd className="mt-0.5 text-sm text-slate-800">{createdAt}</dd>
              </div>
            </div>

            <div className="flex items-start gap-2">
              <CalendarCheck2 className="mt-0.5 h-4 w-4 text-brand-700" aria-hidden="true" />
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">Date Finished</dt>
                <dd className="mt-0.5 text-sm text-slate-800">{completed ? completedAt : 'Not completed yet'}</dd>
              </div>
            </div>
          </dl>
        </div>

      </section>
    </>
  )
}

export default TodoDetailsPage
