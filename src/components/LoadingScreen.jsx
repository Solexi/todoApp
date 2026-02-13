import SpinnerLoader from './SpinnerLoader'

function LoadingScreen() {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl items-center justify-center px-4 py-10">
      <div className="relative w-full max-w-md overflow-hidden rounded-2xl border border-brand-100 bg-white p-8 shadow-sm">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand-50 via-transparent to-brand-100/50" />
        <div className="relative space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">Loading workspace</p>
          <SpinnerLoader label="Preparing your tasks..." />
          <div className="space-y-2">
            <div className="h-2 w-full animate-pulse rounded bg-brand-100" />
            <div className="h-2 w-5/6 animate-pulse rounded bg-brand-100" />
          </div>
        </div>
      </div>
    </main>
  )
}

export default LoadingScreen
