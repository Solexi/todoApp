import { useMemo, useState } from 'react'
import { Outlet, useNavigate, useParams } from 'react-router-dom'
import Seo from '../components/Seo'
import TodoForm from '../components/TodoForm'
import TodoListSkeleton from '../components/TodoListSkeleton'
import TodoListPanel from '../components/TodoListPanel'
import {
  useCreateTodoMutation,
  useDeleteTodoMutation,
  useTodosQuery,
  useUpdateTodoMutation,
} from '../hooks/useTodos'
import { useAuth } from '../hooks/useAuth'
import { normalizeTodoList } from '../utils/todoHelpers'

const ITEMS_PER_PAGE = 10

function TodosPage() {
  const navigate = useNavigate()
  const { id: selectedTodoId } = useParams()
  const { user } = useAuth()

  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [currentPage, setCurrentPage] = useState(1)
  const [formMode, setFormMode] = useState('create')
  const [editingTodo, setEditingTodo] = useState(null)
  const [mutationError, setMutationError] = useState('')
  const [createFormResetKey, setCreateFormResetKey] = useState(0)

  const { data, isLoading, isError, error } = useTodosQuery(user)
  const createMutation = useCreateTodoMutation()
  const updateMutation = useUpdateTodoMutation()
  const deleteMutation = useDeleteTodoMutation()

  const todos = useMemo(() => normalizeTodoList(data ?? []), [data])

  const filteredTodos = useMemo(() => {
    const searchText = search.trim().toLowerCase()

    return todos.filter((todo) => {
      const matchesSearch = todo.normalizedTitle.toLowerCase().includes(searchText)
      const matchesStatus =
        statusFilter === 'all' ||
        (statusFilter === 'completed' && todo.normalizedCompleted) ||
        (statusFilter === 'incomplete' && !todo.normalizedCompleted)

      return matchesSearch && matchesStatus
    })
  }, [todos, search, statusFilter])

  const totalPages = Math.max(1, Math.ceil(filteredTodos.length / ITEMS_PER_PAGE))

  const pagedTodos = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE
    return filteredTodos.slice(start, start + ITEMS_PER_PAGE)
  }, [filteredTodos, currentPage])

  function handlePageChange(page) {
    if (page < 1 || page > totalPages) {
      return
    }

    setCurrentPage(page)
  }

  function handleSearchChange(event) {
    setSearch(event.target.value)
    setCurrentPage(1)
  }

  function handleFilterChange(event) {
    setStatusFilter(event.target.value)
    setCurrentPage(1)
  }

  async function handleCreateTodo(payload) {
    setMutationError('')

    try {
      await createMutation.mutateAsync({
        title: payload.title,
        description: payload.description,
        completed: false,
      })
      setFormMode('create')
      setEditingTodo(null)
      setCreateFormResetKey((value) => value + 1)
    } catch (error) {
      setMutationError(error?.message ?? 'Unable to create todo. Please try again.')
    }
  }

  async function handleUpdateTodo(payload) {
    if (!editingTodo?.normalizedId) {
      return
    }

    setMutationError('')

    try {
      await updateMutation.mutateAsync({
        id: editingTodo.normalizedId,
        payload: {
          title: payload.title,
          description: payload.description,
          completed: Boolean(editingTodo.completed),
        },
      })

      setEditingTodo((previous) =>
        previous
          ? {
              ...previous,
              title: payload.title,
              description: payload.description,
            }
          : previous,
      )
      setFormMode('edit')
    } catch (error) {
      setMutationError(error?.message ?? 'Unable to update todo. Please try again.')
    }
  }

  function handleEditTodo(todo) {
    setMutationError('')
    setEditingTodo({
      normalizedId: todo.normalizedId,
      title: todo.normalizedTitle,
      description: todo.normalizedDescription,
      completed: todo.normalizedCompleted,
    })
    setFormMode('edit')
  }

  function handleSelectTodo(todo) {
    handleEditTodo(todo)
    navigate(`/todos/${todo.normalizedId}`)
  }

  async function handleDeleteTodo(todoId, title) {
    setMutationError('')

    const confirmed = window.confirm(`Delete "${title}"? This action cannot be undone.`)
    if (!confirmed) {
      return
    }

    try {
      await deleteMutation.mutateAsync(todoId)
    } catch (error) {
      setMutationError(error?.message ?? 'Unable to delete todo. Please try again.')
      return
    }

    if (selectedTodoId === String(todoId)) {
      navigate('/todos')
    }
  }

  async function handleToggleComplete(todo) {
    setMutationError('')

    try {
      await updateMutation.mutateAsync({
        id: todo.normalizedId,
        payload: {
          title: todo.normalizedTitle,
          description: todo.normalizedDescription,
          completed: !todo.normalizedCompleted,
        },
      })
    } catch (error) {
      setMutationError(error?.message ?? 'Unable to update completion state. Please try again.')
      return
    }

    if (editingTodo?.normalizedId === todo.normalizedId) {
      setEditingTodo((previous) => (previous ? { ...previous, completed: !todo.normalizedCompleted } : previous))
    }
  }

  const formSubmitting = createMutation.isPending || updateMutation.isPending

  return (
    <>
      <Seo title="Todos" description="Manage tasks with search, filtering, pagination, and details." />

      <section className="mb-6 rounded-xl border border-brand-100 bg-white p-4 shadow-sm md:p-5">
        <h2 className="text-lg font-semibold text-slate-900">Search and Filter</h2>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          <div>
            <label htmlFor="search-title" className="mb-1 block text-sm font-medium text-slate-800">
              Search by title
            </label>
            <input
              id="search-title"
              type="search"
              value={search}
              onChange={handleSearchChange}
              placeholder="e.g. Buy groceries"
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none ring-brand-300 focus:ring"
            />
          </div>

          <div>
            <label htmlFor="status-filter" className="mb-1 block text-sm font-medium text-slate-800">
              Completion status
            </label>
            <select
              id="status-filter"
              value={statusFilter}
              onChange={handleFilterChange}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none ring-brand-300 focus:ring"
            >
              <option value="all">All</option>
              <option value="completed">Completed</option>
              <option value="incomplete">Incomplete</option>
            </select>
          </div>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[1.5fr,1fr]">
        <div className="space-y-6">
          {isLoading ? (
            <TodoListSkeleton />
          ) : isError ? (
            <section className="rounded-xl border border-red-200 bg-white p-4 text-sm text-red-700 shadow-sm" role="alert">
              Failed to load todos: {error?.message ?? 'Unknown error'}
            </section>
          ) : (
            <TodoListPanel
              todos={pagedTodos}
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
              onSelectTodo={handleSelectTodo}
              selectedTodoId={selectedTodoId}
              onDeleteTodo={handleDeleteTodo}
              deletingId={deleteMutation.variables}
              onEditTodo={handleEditTodo}
              onToggleComplete={handleToggleComplete}
              updatingId={updateMutation.isPending ? updateMutation.variables?.id : null}
            />
          )}
        </div>

        <aside className="space-y-6 lg:sticky lg:top-6 lg:self-start">
          <section className="rounded-xl border border-brand-100 bg-white p-4 shadow-sm md:p-5">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-lg font-semibold text-slate-900">{formMode === 'edit' ? 'Edit Todo' : 'Create Todo'}</h2>
              {formMode === 'edit' ? (
                <button
                  type="button"
                  onClick={() => {
                    setFormMode('create')
                    setEditingTodo(null)
                    setCreateFormResetKey((value) => value + 1)
                  }}
                  className="rounded-md border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
                >
                  New Todo
                </button>
              ) : null}
            </div>

            <p className="mt-1 text-sm text-slate-600">
              {formMode === 'edit'
                ? 'You can edit title and description here without scrolling.'
                : 'Create a todo here. Completion is toggled from the list icon.'}
            </p>

            {mutationError ? (
              <p className="mt-3 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">
                {mutationError}
              </p>
            ) : null}

            <div className="mt-4">
              <TodoForm
                key={`${formMode}-${editingTodo?.normalizedId ?? 'new'}-${createFormResetKey}`}
                mode={formMode}
                initialValues={editingTodo}
                onSubmit={formMode === 'edit' ? handleUpdateTodo : handleCreateTodo}
                onCancel={() => {
                  setFormMode('create')
                  setEditingTodo(null)
                  setCreateFormResetKey((value) => value + 1)
                }}
                isSubmitting={formSubmitting}
              />
            </div>
          </section>

          <section className="rounded-xl border border-brand-100 bg-white p-4 shadow-sm md:p-5">
            {selectedTodoId ? (
              <Outlet />
            ) : (
              <div>
                <h3 className="text-base font-semibold text-slate-900">Todo Details</h3>
                <p className="mt-2 text-sm text-slate-600">Select a todo to view details in this panel.</p>
              </div>
            )}
          </section>
        </aside>
      </div>
    </>
  )
}

export default TodosPage
