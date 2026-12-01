import { HashRouter, Link, Route, Routes } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import { ToastProvider } from './context/ToastContext'
import Layout from './components/Layout'
import CatalogPage from './pages/CatalogPage'
import ProductPage from './pages/ProductPage'
import CartPage from './pages/CartPage'
import { EmptyState } from './components/States'

// HashRouter is used so routing works on GitHub Pages without server config
export default function App() {
  return (
    <HashRouter>
      <CartProvider>
        <ToastProvider>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<CatalogPage />} />
              <Route path="product/:id" element={<ProductPage />} />
              <Route path="cart" element={<CartPage />} />
              <Route
                path="*"
                element={
                  <EmptyState
                    icon="🧭"
                    title="Page not found"
                    action={<Link to="/" className="rounded-xl bg-indigo-600 px-5 py-2.5 font-semibold text-white">Back to catalog</Link>}
                  />
                }
              />
            </Route>
          </Routes>
        </ToastProvider>
      </CartProvider>
    </HashRouter>
  )
}
