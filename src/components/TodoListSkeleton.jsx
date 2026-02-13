function TodoListSkeleton() {
  return (
    <section className="rounded-xl border border-brand-100 bg-white p-4 shadow-sm md:p-5" aria-label="Loading todo list">
      <div className="mb-4 flex items-center justify-between">
        <div className="h-5 w-32 animate-pulse rounded bg-brand-100" />
        <div className="h-4 w-20 animate-pulse rounded bg-brand-100" />
      </div>

      <ul className="space-y-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <li key={index} className="rounded-lg border border-slate-200 p-3">
            <div className="flex items-center justify-between gap-3">
              <div className="flex-1 space-y-2">
                <div className="h-4 w-3/4 animate-pulse rounded bg-slate-200" />
                <div className="h-3 w-28 animate-pulse rounded bg-slate-100" />
              </div>
              <div className="h-8 w-20 animate-pulse rounded bg-brand-100" />
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default TodoListSkeleton
