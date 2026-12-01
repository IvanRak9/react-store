export default function Rating({ value = 0, className = '' }) {
  const rounded = Math.round(value)
  return (
    <div className={`flex items-center gap-1 text-sm ${className}`} aria-label={`Rating ${value.toFixed(1)} out of 5`}>
      <span className="text-amber-400">{'★'.repeat(rounded)}</span>
      <span className="text-slate-300">{'★'.repeat(5 - rounded)}</span>
      <span className="ml-1 text-slate-500">{value.toFixed(1)}</span>
    </div>
  )
}
