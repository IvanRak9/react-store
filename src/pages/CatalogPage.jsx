import { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { getCategories, getProducts } from '../api/products'
import { useFetch } from '../hooks/useFetch'
import { useDebounce } from '../hooks/useDebounce'
import ProductCard from '../components/ProductCard'
import { EmptyState, ErrorState, ProductGridSkeleton } from '../components/States'

const PAGE_SIZE = 12

const sortOptions = {
  featured: { label: 'Featured', fn: null },
  'price-asc': { label: 'Price: low to high', fn: (a, b) => a.price - b.price },
  'price-desc': { label: 'Price: high to low', fn: (a, b) => b.price - a.price },
  rating: { label: 'Top rated', fn: (a, b) => b.rating - a.rating },
  discount: { label: 'Biggest discount', fn: (a, b) => b.discountPercentage - a.discountPercentage },
}

export default function CatalogPage() {
  // Filters live in the URL (?q=phone&category=laptops&sort=rating&page=2)
  // so the page can be shared, bookmarked and restored with the Back button.
  const [params, setParams] = useSearchParams()
  const category = params.get('category') ?? 'all'
  const sort = sortOptions[params.get('sort')] ? params.get('sort') : 'featured'
  const page = Math.max(1, Number(params.get('page')) || 1)

  const [search, setSearch] = useState(params.get('q') ?? '')
  const debouncedSearch = useDebounce(search.trim().toLowerCase(), 300)

  const products = useFetch(getProducts, [])
  const categories = useFetch(getCategories, [])

  const updateParams = (changes) => {
    const next = new URLSearchParams(params)
    Object.entries(changes).forEach(([key, value]) => {
      if (!value || value === 'all' || value === 'featured' || (key === 'page' && value === 1)) next.delete(key)
      else next.set(key, value)
    })
    setParams(next, { replace: true })
  }

  // Sync debounced search text to the URL and reset to page 1
  // (only when the debounced text itself changed)
  const lastSyncedSearch = useRef(debouncedSearch)
  useEffect(() => {
    if (lastSyncedSearch.current === debouncedSearch) return
    lastSyncedSearch.current = debouncedSearch
    const next = new URLSearchParams(params)
    if (debouncedSearch) next.set('q', debouncedSearch)
    else next.delete('q')
    next.delete('page')
    setParams(next, { replace: true })
  }, [debouncedSearch, params, setParams])

  // Filter + sort only when something relevant changes
  const filtered = useMemo(() => {
    if (!products.data) return []
    const result = products.data.filter((p) => {
      const matchesCategory = category === 'all' || p.category === category
      const matchesSearch =
        !debouncedSearch ||
        p.title.toLowerCase().includes(debouncedSearch) ||
        p.brand?.toLowerCase().includes(debouncedSearch)
      return matchesCategory && matchesSearch
    })
    const sorter = sortOptions[sort].fn
    return sorter ? [...result].sort(sorter) : result
  }, [products.data, category, debouncedSearch, sort])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const visible = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

  const resetFilters = () => {
    setSearch('')
    setParams({}, { replace: true })
  }

  return (
    <>
      {/* Hero banner */}
      <section className="mb-8 overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-500 px-6 py-10 text-white sm:px-10">
        <p className="text-sm font-semibold uppercase tracking-widest text-indigo-100">Winter sale</p>
        <h1 className="mt-2 max-w-xl text-3xl font-extrabold leading-tight sm:text-4xl">
          Everything you need, delivered fast
        </h1>
        <p className="mt-3 max-w-lg text-indigo-100">
          Browse {products.data?.length ?? '190+'} products across{' '}
          {categories.data?.length ?? '20+'} categories.
        </p>
      </section>

      {/* Toolbar */}
      <div className="mb-6 grid gap-3 sm:grid-cols-[1fr_auto_auto]">
        <label className="relative">
          <span className="sr-only">Search products</span>
          <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">🔍</span>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or brand…"
            className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-11 pr-4 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/15"
          />
        </label>

        <select
          value={category}
          onChange={(e) => updateParams({ category: e.target.value, page: 1 })}
          aria-label="Category"
          className="rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-indigo-500"
        >
          <option value="all">All categories</option>
          {categories.data?.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(e) => updateParams({ sort: e.target.value, page: 1 })}
          aria-label="Sort by"
          className="rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-indigo-500"
        >
          {Object.entries(sortOptions).map(([value, { label }]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>

      {/* Content */}
      {products.loading ? (
        <ProductGridSkeleton />
      ) : products.error ? (
        <ErrorState message={products.error.message} onRetry={products.retry} />
      ) : filtered.length === 0 ? (
        <EmptyState
          title="No products found"
          text="Try another search term or category."
          action={
            <button onClick={resetFilters} className="rounded-xl bg-indigo-600 px-5 py-2.5 font-semibold text-white hover:bg-indigo-700">
              Reset filters
            </button>
          }
        />
      ) : (
        <>
          <p className="mb-4 text-sm text-slate-500">
            Showing {(currentPage - 1) * PAGE_SIZE + 1}–{Math.min(currentPage * PAGE_SIZE, filtered.length)} of{' '}
            {filtered.length} products
          </p>
          <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
            {visible.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <Pagination
            page={currentPage}
            totalPages={totalPages}
            onChange={(p) => {
              updateParams({ page: p })
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
          />
        </>
      )}
    </>
  )
}

function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null

  // Show first, last, current ±1 and "…" in between
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1).filter(
    (p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1,
  )

  const btn = 'grid h-10 min-w-10 place-items-center rounded-xl px-3 text-sm font-semibold transition'

  return (
    <nav className="mt-10 flex flex-wrap items-center justify-center gap-2" aria-label="Pagination">
      <button
        onClick={() => onChange(page - 1)}
        disabled={page === 1}
        className={`${btn} bg-white ring-1 ring-slate-200 hover:bg-slate-100 disabled:opacity-40`}
      >
        ←
      </button>
      {pages.map((p, i) => (
        <span key={p} className="flex items-center gap-2">
          {i > 0 && p - pages[i - 1] > 1 && <span className="text-slate-400">…</span>}
          <button
            onClick={() => onChange(p)}
            aria-current={p === page ? 'page' : undefined}
            className={`${btn} ${p === page ? 'bg-indigo-600 text-white' : 'bg-white ring-1 ring-slate-200 hover:bg-slate-100'}`}
          >
            {p}
          </button>
        </span>
      ))}
      <button
        onClick={() => onChange(page + 1)}
        disabled={page === totalPages}
        className={`${btn} bg-white ring-1 ring-slate-200 hover:bg-slate-100 disabled:opacity-40`}
      >
        →
      </button>
    </nav>
  )
}
