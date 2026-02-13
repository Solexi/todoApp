import { useState } from 'react'
import Seo from '../components/Seo'

function ErrorTestPage() {
  const [shouldThrow, setShouldThrow] = useState(false)

  if (shouldThrow) {
    throw new Error('Deliberate test error: Error Boundary is working as expected.')
  }

  return (
    <>
      <Seo title="Error Boundary Test" description="Route used to verify error boundary handling." />
      <section className="rounded-xl border border-brand-100 bg-white p-6 shadow-sm" aria-labelledby="error-test-heading">
        <h2 id="error-test-heading" className="text-xl font-semibold text-slate-900">
          Error Boundary Test Route
        </h2>
        <p className="mt-2 text-sm text-slate-700">
          Use the button below to intentionally trigger a runtime error and confirm the Error Boundary fallback works.
        </p>
        <button
          type="button"
          onClick={() => setShouldThrow(true)}
          className="mt-4 rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
        >
          Trigger Error Boundary
        </button>
      </section>
    </>
  )
}

export default ErrorTestPage
