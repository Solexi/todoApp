import { Link } from 'react-router-dom'
import Seo from '../components/Seo'

function NotFoundPage() {
  return (
    <>
      <Seo title="Page Not Found" description="Custom 404 page for undefined routes." />
      <main className="mx-auto flex min-h-[72vh] w-full max-w-4xl items-center justify-center px-4 py-10">
        <section
          className="relative w-full overflow-hidden rounded-3xl border border-brand-100 bg-white p-8 text-center shadow-sm md:p-12"
          aria-labelledby="not-found-title"
        >
          <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-brand-100 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-16 h-48 w-48 rounded-full bg-brand-200/70 blur-3xl" />

          <div className="relative">
            <p className="inline-flex rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-brand-700">
              Error 404
            </p>

            <h1 id="not-found-title" className="mt-4 text-4xl font-extrabold text-slate-900 md:text-5xl">
              This task got lost
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-slate-700 md:text-base">
              Looks like this page wandered off your board. Let&apos;s get you back to something useful.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/todos"
                className="rounded-md bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
              >
                Back to Todos
              </Link>
              <Link
                to="/profile"
                className="rounded-md border border-brand-200 bg-white px-5 py-2.5 text-sm font-semibold text-brand-700 hover:bg-brand-50"
              >
                Open Profile
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}

export default NotFoundPage
