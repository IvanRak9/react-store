import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import { formatPrice, originalPrice } from '../utils/format'
import Rating from './Rating'

export default function ProductCard({ product }) {
  const { add, getQuantity } = useCart()
  const toast = useToast()
  const inCart = getQuantity(product.id)
  const soldOut = product.stock === 0 || inCart >= product.stock

  const handleAdd = () => {
    add(product)
    toast(`“${product.title}” added to cart`)
  }

  return (
    <article className="group animate-fade-in flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-xl">
      <Link to={`/product/${product.id}`} className="relative block aspect-square bg-slate-100">
        <img
          src={product.thumbnail}
          alt={product.title}
          loading="lazy"
          className="h-full w-full object-contain p-4 transition duration-300 group-hover:scale-105"
        />
        {product.discountPercentage >= 10 && (
          <span className="absolute left-3 top-3 rounded-full bg-rose-500 px-2 py-0.5 text-xs font-bold text-white">
            −{Math.round(product.discountPercentage)}%
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">{product.brand ?? product.category}</p>
        <Link to={`/product/${product.id}`} className="mt-1 line-clamp-2 font-semibold hover:text-indigo-600">
          {product.title}
        </Link>
        <Rating value={product.rating} className="mt-2" />

        <div className="mt-auto flex items-end justify-between gap-2 pt-4">
          <div>
            <p className="text-lg font-bold">{formatPrice(product.price)}</p>
            {product.discountPercentage >= 10 && (
              <p className="text-xs text-slate-400 line-through">
                {formatPrice(originalPrice(product.price, product.discountPercentage))}
              </p>
            )}
          </div>
          <button
            onClick={handleAdd}
            disabled={soldOut}
            className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700 active:scale-95 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            {soldOut ? 'Sold out' : inCart ? `In cart (${inCart})` : 'Add to cart'}
          </button>
        </div>
      </div>
    </article>
  )
}
