import { useEffect } from 'react'
import { useForm } from 'react-hook-form'

function TodoForm({ mode, initialValues, onSubmit, onCancel, isSubmitting }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      title: initialValues?.title ?? '',
      description: initialValues?.description ?? '',
    },
  })

  useEffect(() => {
    reset({
      title: initialValues?.title ?? '',
      description: initialValues?.description ?? '',
    })
  }, [initialValues, reset])

  const submitText = mode === 'edit' ? 'Update Todo' : 'Create Todo'

  return (
    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)} aria-label={`${mode} todo form`}>
      <div>
        <label htmlFor="todo-title" className="mb-1 block text-sm font-medium text-slate-800">
          Title
        </label>
        <input
          id="todo-title"
          type="text"
          className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm outline-none ring-brand-300 focus:ring"
          {...register('title', { required: 'Title is required', minLength: { value: 2, message: 'Minimum 2 characters' } })}
          aria-invalid={Boolean(errors.title)}
        />
        {errors.title ? (
          <p role="alert" className="mt-1 text-xs text-red-600">
            {errors.title.message}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="todo-description" className="mb-1 block text-sm font-medium text-slate-800">
          Description
        </label>
        <textarea
          id="todo-description"
          rows={4}
          className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm outline-none ring-brand-300 focus:ring"
          {...register('description')}
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          className="rounded-md bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-70"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Saving...' : submitText}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
        >
          Cancel
        </button>
      </div>
    </form>
  )
}

export default TodoForm
