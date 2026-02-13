import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import Seo from '../components/Seo'
import { useAuth } from '../hooks/useAuth'

function SignupPage() {
  const navigate = useNavigate()
  const { signup } = useAuth()
  const [formError, setFormError] = useState('')

  const {
    register,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  })

  async function onSubmit(values) {
    setFormError('')
    clearErrors('confirmPassword')

    if (values.password !== values.confirmPassword) {
      setError('confirmPassword', {
        type: 'manual',
        message: 'Passwords do not match',
      })
      return
    }

    try {
      await signup({
        name: values.name,
        email: values.email,
        password: values.password,
      })
      navigate('/todos', { replace: true })
    } catch (error) {
      setFormError(error?.message ?? 'Unable to create account. Please try again.')
    }
  }

  return (
    <>
      <Seo title="Sign Up" description="Create an account to manage your todo tasks." />
      <main className="mx-auto flex min-h-[70vh] max-w-md items-center justify-center px-4 py-10">
        <section className="w-full rounded-xl border border-brand-100 bg-white p-6 shadow-sm" aria-labelledby="signup-heading">
          <h1 id="signup-heading" className="text-2xl font-bold text-slate-900">
            Create Account
          </h1>
          <p className="mt-1 text-sm text-slate-600">Register to access your personalized tasks.</p>

          <form className="mt-5 space-y-4" onSubmit={handleSubmit(onSubmit)}>
            <div>
              <label htmlFor="signup-name" className="mb-1 block text-sm font-medium text-slate-800">
                Name
              </label>
              <input
                id="signup-name"
                type="text"
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none ring-brand-300 focus:ring"
                {...register('name', { required: 'Name is required', minLength: { value: 2, message: 'Minimum 2 characters' } })}
                aria-invalid={Boolean(errors.name)}
              />
              {errors.name ? <p className="mt-1 text-xs text-red-600">{errors.name.message}</p> : null}
            </div>

            <div>
              <label htmlFor="signup-email" className="mb-1 block text-sm font-medium text-slate-800">
                Email
              </label>
              <input
                id="signup-email"
                type="email"
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none ring-brand-300 focus:ring"
                {...register('email', { required: 'Email is required' })}
                aria-invalid={Boolean(errors.email)}
              />
              {errors.email ? <p className="mt-1 text-xs text-red-600">{errors.email.message}</p> : null}
            </div>

            <div>
              <label htmlFor="signup-password" className="mb-1 block text-sm font-medium text-slate-800">
                Password
              </label>
              <input
                id="signup-password"
                type="password"
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none ring-brand-300 focus:ring"
                {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'Minimum 6 characters' } })}
                aria-invalid={Boolean(errors.password)}
              />
              {errors.password ? <p className="mt-1 text-xs text-red-600">{errors.password.message}</p> : null}
            </div>

            <div>
              <label htmlFor="signup-confirm" className="mb-1 block text-sm font-medium text-slate-800">
                Confirm password
              </label>
              <input
                id="signup-confirm"
                type="password"
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none ring-brand-300 focus:ring"
                {...register('confirmPassword', {
                  required: 'Please confirm your password',
                })}
                aria-invalid={Boolean(errors.confirmPassword)}
              />
              {errors.confirmPassword ? <p className="mt-1 text-xs text-red-600">{errors.confirmPassword.message}</p> : null}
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
              {isSubmitting ? 'Creating account...' : 'Create account'}
            </button>
          </form>

          <p className="mt-4 text-sm text-slate-700">
            Already have an account?{' '}
            <Link to="/login" className="font-medium text-brand-700 hover:underline">
              Sign in
            </Link>
          </p>
        </section>
      </main>
    </>
  )
}

export default SignupPage
