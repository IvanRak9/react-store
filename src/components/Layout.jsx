import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { useCart } from '../context/CartContext'

export default function Layout() {
  const { count } = useCart()
  const { pathname } = useLocation()

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  const navClass = ({ isActive }) =>
    `text-sm font-medium transition-colors ${isActive ? 'text-indigo-600' : 'text-slate-600 hover:text-slate-900'}`

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2 text-lg font-extrabold tracking-tight">
            <img src="./favicon.svg" alt="" className="h-8 w-8" />
            ShopLite
          </Link>

          <nav className="flex items-center gap-6">
            <NavLink to="/" end className={navClass}>
              Catalog
            </NavLink>
            <NavLink
              to="/cart"
              className="relative grid h-10 w-10 place-items-center rounded-full bg-slate-100 text-lg transition hover:bg-slate-200"
              aria-label={`Cart, ${count} items`}
            >
              🛒
              {count > 0 && (
                <span
                  key={count}
                  className="animate-slide-in absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-indigo-600 px-1 text-xs font-bold text-white"
                >
                  {count}
                </span>
              )}
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6">
        <Outlet />
      </main>

      <footer className="border-t border-slate-200 py-6 text-center text-sm text-slate-500">
        ShopLite — demo store. Product data from{' '}
        <a href="https://dummyjson.com" target="_blank" rel="noreferrer" className="underline hover:text-slate-800">
          DummyJSON
        </a>
        .
      </footer>
    </div>
  )
}
