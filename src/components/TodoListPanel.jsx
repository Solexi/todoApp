import clsx from 'clsx'
import { CircleCheckBig, CircleDashed, Eye, Loader2, Pencil, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'

function TodoListPanel({
  todos,
  currentPage,
  totalPages,
  onPageChange,
  onSelectTodo,
  selectedTodoId,
  onDeleteTodo,
  deletingId,
  onEditTodo,
  onToggleComplete,
  updatingId,
}) {
  return (
    <section aria-labelledby="todo-list-heading" className="rounded-xl border border-brand-100 bg-white p-4 shadow-sm md:p-5">
      <div className="mb-4 flex items-center justify-between">
        <h2 id="todo-list-heading" className="text-lg font-semibold text-slate-900">
          Todo List
        </h2>
        <p className="text-xs text-slate-500">10 items per page</p>
      </div>

      {todos.length === 0 ? (
        <p className="rounded-md bg-brand-50 px-3 py-4 text-sm text-slate-700">No todos match your current search or filter.</p>
      ) : (
        <ul className="space-y-3" aria-live="polite">
          {todos.map((todo) => (
            <li
              key={todo.normalizedId}
              className={clsx(
                'rounded-lg border p-3 transition-colors',
                todo.normalizedId === selectedTodoId
                  ? 'border-brand-300 bg-brand-50'
                  : 'border-slate-200 bg-white hover:border-brand-200',
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 flex-1 items-start gap-2">
                  <button
                    type="button"
                    onClick={() => onToggleComplete(todo)}
                    className="mt-0.5 rounded-full p-0.5 text-left"
                    aria-label={`Mark ${todo.normalizedTitle} as ${todo.normalizedCompleted ? 'incomplete' : 'completed'}`}
                    disabled={updatingId === todo.normalizedId}
                  >
                    {updatingId === todo.normalizedId ? (
                      <Loader2 className="h-4 w-4 shrink-0 animate-spin text-brand-600" aria-hidden="true" />
                    ) : todo.normalizedCompleted ? (
                      <CircleCheckBig className="h-4 w-4 shrink-0 text-green-600" aria-hidden="true" />
                    ) : (
                      <CircleDashed className="h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectTodo(todo)}
                    className="min-w-0 flex-1 text-left"
                    aria-label={`Open details for ${todo.normalizedTitle}`}
                  >
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-medium text-slate-900">{todo.normalizedTitle}</span>
                      <span className="mt-1 block text-xs text-slate-600">
                        {todo.normalizedCompleted ? 'Completed' : 'Incomplete'}
                      </span>
                    </span>
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <Link
                    to={`/todos/${todo.normalizedId}`}
                    className="rounded-md border border-brand-200 p-2 text-brand-700 hover:bg-brand-100"
                    aria-label={`View details for ${todo.normalizedTitle}`}
                  >
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => onEditTodo(todo)}
                    className="rounded-md border border-slate-200 p-2 text-slate-700 hover:bg-slate-100"
                    aria-label={`Edit ${todo.normalizedTitle}`}
                  >
                    <Pencil className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteTodo(todo.normalizedId, todo.normalizedTitle)}
                    className="rounded-md border border-red-200 p-2 text-red-700 hover:bg-red-50 disabled:opacity-60"
                    disabled={deletingId === todo.normalizedId}
                    aria-label={`Delete ${todo.normalizedTitle}`}
                  >
                    {deletingId === todo.normalizedId ? (
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    ) : (
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-4">
        <button
          type="button"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Previous
        </button>
        <p className="text-sm text-slate-700" aria-live="polite">
          Page {currentPage} of {totalPages}
        </p>
        <button
          type="button"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </section>
  )
}

export default TodoListPanel
