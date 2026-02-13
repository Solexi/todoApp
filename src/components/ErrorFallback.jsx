import { Link } from 'react-router-dom'

function ErrorFallback() {
  return (
    <main className="mx-auto flex min-h-[72vh] w-full max-w-4xl items-center justify-center px-4 py-10">
      <section
        className="relative w-full overflow-hidden rounded-3xl border border-red-100 bg-white p-8 text-center shadow-sm md:p-12"
        aria-labelledby="error-fallback-title"
      >
        <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-red-100/80 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-16 h-48 w-48 rounded-full bg-brand-200/60 blur-3xl" />

        <div className="relative">
          <p className="inline-flex rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-red-700">
            Runtime Error
          </p>

          <h1 id="error-fallback-title" className="mt-4 text-4xl font-extrabold text-slate-900 md:text-5xl">
            Something crashed here
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-slate-700 md:text-base">
            The page hit an unexpected issue. Reload to recover or jump back to your task board.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="rounded-md bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
            >
              Reload App
            </button>
            <Link
              to="/todos"
              className="rounded-md border border-brand-200 bg-white px-5 py-2.5 text-sm font-semibold text-brand-700 hover:bg-brand-50"
            >
              Back to Todos
            </Link>
          </div>

          <div className="mt-8 grid gap-3 text-left sm:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Quick Recovery</p>
              <p className="mt-1 text-sm text-slate-700">Reload the app to reset UI state and retry the action.</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Validation Route</p>
              <p className="mt-1 text-sm text-slate-700">Use Error Test later to verify the boundary still catches failures.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default ErrorFallback
