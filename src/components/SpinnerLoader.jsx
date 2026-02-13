function SpinnerLoader({ label = 'Loading...', size = 'md' }) {
  const sizeClass = size === 'sm' ? 'h-5 w-5 border-2' : 'h-8 w-8 border-[3px]'

  return (
    <div className="flex items-center gap-3" role="status" aria-live="polite">
      <span className={`inline-block animate-spin rounded-full border-brand-200 border-t-brand-600 ${sizeClass}`} />
      <span className="text-sm font-medium text-slate-700">{label}</span>
    </div>
  )
}

export default SpinnerLoader
