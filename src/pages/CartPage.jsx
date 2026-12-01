import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/format'
import QuantityControl from '../components/QuantityControl'
import { EmptyState } from '../components/States'

const FREE_SHIPPING_FROM = 100
const SHIPPING_COST = 9.99

export default function CartPage() {
  const { items, subtotal, setQuantity, remove, clear } = useCart()
  const [ordered, setOrdered] = useState(false)

  if (ordered) {
    return (
      <EmptyState
        icon="🎉"
        title="Thank you for your order!"
        text="This is a demo store, so nothing will be shipped — but the checkout flow works."
        action={<Link to="/" className="rounded-xl bg-indigo-600 px-5 py-2.5 font-semibold text-white hover:bg-indigo-700">Continue shopping</Link>}
      />
    )
  }

  if (items.length === 0) {
    return (
      <EmptyState
        icon="🛒"
        title="Your cart is empty"
        text="Looks like you haven't added anything yet."
        action={<Link to="/" className="rounded-xl bg-indigo-600 px-5 py-2.5 font-semibold text-white hover:bg-indigo-700">Go to catalog</Link>}
      />
    )
  }

  const shipping = subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_COST
  const total = subtotal + shipping
  const leftForFreeShipping = FREE_SHIPPING_FROM - subtotal

  const handleCheckout = () => {
    clear()
    setOrdered(true)
  }

  return (
    <div className="animate-fade-in">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-extrabold tracking-tight">Shopping cart</h1>
        <button onClick={clear} className="text-sm font-semibold text-slate-500 hover:text-rose-600">
          Clear cart
        </button>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <ul className="divide-y divide-slate-200 rounded-2xl bg-white ring-1 ring-slate-200">
          {items.map((item) => (
            <li key={item.id} className="flex gap-4 p-4 sm:p-5">
              <Link to={`/product/${item.id}`} className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-slate-100">
                <img src={item.thumbnail} alt={item.title} className="h-full w-full object-contain p-2" />
              </Link>
              <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
                <div className="flex-1">
                  <Link to={`/product/${item.id}`} className="font-semibold hover:text-indigo-600">{item.title}</Link>
                  <p className="text-sm text-slate-500">{formatPrice(item.price)} each</p>
                </div>
                <QuantityControl size="sm" value={item.quantity} max={item.stock} onChange={(q) => setQuantity(item.id, q)} />
                <p className="w-24 font-bold sm:text-right">{formatPrice(item.price * item.quantity)}</p>
                <button onClick={() => remove(item.id)} aria-label={`Remove ${item.title}`} className="self-start text-slate-400 hover:text-rose-600 sm:self-center">
                  ✕
                </button>
              </div>
            </li>
          ))}
        </ul>

        <aside className="h-fit rounded-2xl bg-white p-6 ring-1 ring-slate-200 lg:sticky lg:top-24">
          <h2 className="text-lg font-bold">Order summary</h2>

          {leftForFreeShipping > 0 ? (
            <div className="mt-4">
              <p className="text-sm text-slate-600">
                Add <b>{formatPrice(leftForFreeShipping)}</b> more for free shipping
              </p>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full rounded-full bg-indigo-600 transition-all" style={{ width: `${(subtotal / FREE_SHIPPING_FROM) * 100}%` }} />
              </div>
            </div>
          ) : (
            <p className="mt-4 text-sm font-semibold text-emerald-600">✓ You get free shipping!</p>
          )}

          <dl className="mt-6 space-y-3 text-sm">
            <div className="flex justify-between"><dt className="text-slate-500">Subtotal</dt><dd className="font-semibold">{formatPrice(subtotal)}</dd></div>
            <div className="flex justify-between"><dt className="text-slate-500">Shipping</dt><dd className="font-semibold">{shipping ? formatPrice(shipping) : 'Free'}</dd></div>
            <div className="flex justify-between border-t border-slate-200 pt-3 text-base"><dt className="font-bold">Total</dt><dd className="font-extrabold">{formatPrice(total)}</dd></div>
          </dl>

          <button onClick={handleCheckout} className="mt-6 w-full rounded-xl bg-indigo-600 py-3 font-semibold text-white transition hover:bg-indigo-700 active:scale-[0.98]">
            Checkout
          </button>
          <Link to="/" className="mt-3 block text-center text-sm font-semibold text-slate-500 hover:text-indigo-600">
            ← Continue shopping
          </Link>
        </aside>
      </div>
    </div>
  )
}
