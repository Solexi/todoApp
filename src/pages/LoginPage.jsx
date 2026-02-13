import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import Seo from '../components/Seo'
import { useAuth } from '../hooks/useAuth'

function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { login } = useAuth()
  const [formError, setFormError] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      email: '',
      password: '',
    },
  })

  async function onSubmit(values) {
    setFormError('')

    try {
      await login(values)
      const redirectPath = location.state?.from?.pathname ?? '/todos'
      navigate(redirectPath, { replace: true })
    } catch (error) {
      setFormError(error?.message ?? 'Unable to login. Please try again.')
    }
  }

  return (
    <>
      <Seo title="Login" description="Login to access and manage your todo tasks." />
      <main className="mx-auto flex min-h-[70vh] max-w-md items-center justify-center px-4 py-10">
        <section className="w-full rounded-xl border border-brand-100 bg-white p-6 shadow-sm" aria-labelledby="login-heading">
          <h1 id="login-heading" className="text-2xl font-bold text-slate-900">
            Login
          </h1>
          <p className="mt-1 text-sm text-slate-600">Sign in to access your tasks.</p>

          <form className="mt-5 space-y-4" onSubmit={handleSubmit(onSubmit)}>
            <div>
              <label htmlFor="login-email" className="mb-1 block text-sm font-medium text-slate-800">
                Email
              </label>
              <input
                id="login-email"
                type="email"
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none ring-brand-300 focus:ring"
                {...register('email', { required: 'Email is required' })}
                aria-invalid={Boolean(errors.email)}
              />
              {errors.email ? <p className="mt-1 text-xs text-red-600">{errors.email.message}</p> : null}
            </div>

            <div>
              <label htmlFor="login-password" className="mb-1 block text-sm font-medium text-slate-800">
                Password
              </label>
              <input
                id="login-password"
                type="password"
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none ring-brand-300 focus:ring"
                {...register('password', { required: 'Password is required' })}
                aria-invalid={Boolean(errors.password)}
              />
              {errors.password ? <p className="mt-1 text-xs text-red-600">{errors.password.message}</p> : null}
            </div>

            {formError ? (
              <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">
                {formError}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-md bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700 disabled:opacity-70"
            >
              {isSubmitting ? 'Signing in...' : 'Sign in'}
            </button>
          </form>

          <p className="mt-4 text-sm text-slate-700">
            Don&apos;t have an account?{' '}
            <Link to="/signup" className="font-medium text-brand-700 hover:underline">
              Create one
            </Link>
          </p>
        </section>
      </main>
    </>
  )
}

export default LoginPage
