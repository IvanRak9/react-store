export default function QuantityControl({ value, max, onChange, size = 'md' }) {
  const btn = size === 'sm' ? 'h-8 w-8' : 'h-11 w-11'
  return (
    <div className="inline-flex items-center rounded-xl ring-1 ring-slate-300">
      <button
        onClick={() => onChange(value - 1)}
        className={`${btn} rounded-l-xl text-lg hover:bg-slate-100`}
        aria-label="Decrease quantity"
      >
        −
      </button>
      <span className="min-w-10 text-center font-semibold" aria-live="polite">
        {value}
      </span>
      <button
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
        className={`${btn} rounded-r-xl text-lg hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40`}
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  )
}
