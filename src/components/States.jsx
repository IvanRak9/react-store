// Loading skeletons, error and empty states used across pages

export function ProductGridSkeleton({ count = 8 }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="animate-pulse overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200">
          <div className="aspect-square bg-slate-200" />
          <div className="space-y-3 p-4">
            <div className="h-3 w-1/3 rounded bg-slate-200" />
            <div className="h-4 w-4/5 rounded bg-slate-200" />
            <div className="h-6 w-1/2 rounded bg-slate-200" />
          </div>
        </div>
      ))}
    </div>
  )
}

export function ErrorState({ message = 'Something went wrong.', onRetry }) {
  return (
    <div className="mx-auto max-w-md rounded-2xl bg-white p-10 text-center ring-1 ring-slate-200">
      <p className="text-4xl">⚠️</p>
      <h2 className="mt-3 text-lg font-bold">Could not load data</h2>
      <p className="mt-1 text-slate-500">{message}</p>
      {onRetry && (
        <button onClick={onRetry} className="mt-6 rounded-xl bg-slate-900 px-5 py-2.5 font-semibold text-white hover:bg-slate-700">
          Try again
        </button>
      )}
    </div>
  )
}

export function EmptyState({ icon = '🔍', title, text, action }) {
  return (
    <div className="mx-auto max-w-md py-16 text-center">
      <p className="text-5xl">{icon}</p>
      <h2 className="mt-4 text-xl font-bold">{title}</h2>
      {text && <p className="mt-2 text-slate-500">{text}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  )
}
