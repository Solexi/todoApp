import { Component } from 'react'

class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, info) {
    console.error('ErrorBoundary caught an error:', error, info)
  }

  resetError = () => {
    this.setState({ hasError: false, error: null })
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback
      }

      return (
        <div className="mx-auto flex min-h-screen max-w-3xl items-center justify-center p-6">
          <div className="w-full rounded-xl border border-red-200 bg-white p-8 text-center shadow-sm">
            <h1 className="text-2xl font-semibold text-red-700">Something went wrong</h1>
            <p className="mt-3 text-slate-700">{this.state.error?.message ?? 'Unknown error occurred.'}</p>
            <button
              onClick={this.resetError}
              className="mt-6 rounded-md bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700"
            >
              Try again
            </button>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
