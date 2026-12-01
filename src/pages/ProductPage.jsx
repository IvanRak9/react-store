import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getProduct } from '../api/products'
import { useFetch } from '../hooks/useFetch'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import { capitalize, formatPrice, originalPrice } from '../utils/format'
import Rating from '../components/Rating'
import QuantityControl from '../components/QuantityControl'
import { ErrorState } from '../components/States'

export default function ProductPage() {
  const { id } = useParams()
  // key={id} remounts the details when navigating between products,
  // so old data is never shown for a new id
  return <ProductDetails key={id} id={id} />
}

function ProductDetails({ id }) {
  const { data: product, loading, error, retry } = useFetch(({ signal }) => getProduct(id, { signal }), [id])
  const { add, getQuantity } = useCart()
  const toast = useToast()
  const [activeImage, setActiveImage] = useState(0)
  const [quantity, setQuantity] = useState(1)

  if (loading) return <DetailsSkeleton />
  if (error) {
    return error.message.includes('404') ? (
      <ErrorState message="This product does not exist." />
    ) : (
      <ErrorState message={error.message} onRetry={retry} />
    )
  }

  const inCart = getQuantity(product.id)
  const available = product.stock - inCart
  const images = product.images?.length ? product.images : [product.thumbnail]

  const handleAdd = () => {
    add(product, quantity)
    toast(`Added ${quantity} × “${product.title}” to cart`)
    setQuantity(1)
  }

  return (
    <div className="animate-fade-in">
      <nav className="mb-6 text-sm text-slate-500" aria-label="Breadcrumb">
        <Link to="/" className="hover:text-indigo-600">Catalog</Link>
        <span className="mx-2">/</span>
        <Link to={`/?category=${product.category}`} className="hover:text-indigo-600">{capitalize(product.category)}</Link>
        <span className="mx-2">/</span>
        <span className="text-slate-800">{product.title}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        {/* Gallery */}
        <div>
          <div className="aspect-square overflow-hidden rounded-3xl bg-white ring-1 ring-slate-200">
            <img src={images[activeImage]} alt={product.title} className="h-full w-full object-contain p-8" />
          </div>
          {images.length > 1 && (
            <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
              {images.map((src, i) => (
                <button
                  key={src}
                  onClick={() => setActiveImage(i)}
                  aria-label={`Show image ${i + 1}`}
                  className={`h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-white ring-2 transition ${
                    i === activeImage ? 'ring-indigo-600' : 'ring-slate-200 hover:ring-slate-400'
                  }`}
                >
                  <img src={src} alt="" className="h-full w-full object-contain p-1" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          {product.brand && <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">{product.brand}</p>}
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight">{product.title}</h1>
          <Rating value={product.rating} className="mt-3" />

          <div className="mt-6 flex items-end gap-3">
            <p className="text-4xl font-extrabold">{formatPrice(product.price)}</p>
            {product.discountPercentage >= 1 && (
              <>
                <p className="pb-1 text-lg text-slate-400 line-through">
                  {formatPrice(originalPrice(product.price, product.discountPercentage))}
                </p>
                <span className="mb-1.5 rounded-full bg-rose-100 px-2 py-0.5 text-sm font-bold text-rose-600">
                  −{Math.round(product.discountPercentage)}%
                </span>
              </>
            )}
          </div>

          <p className="mt-6 leading-relaxed text-slate-600">{product.description}</p>

          <p className={`mt-6 text-sm font-semibold ${available > 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
            {available > 0 ? `In stock: ${available}` : 'Out of stock'}
            {inCart > 0 && <span className="ml-2 font-normal text-slate-500">({inCart} already in cart)</span>}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-4">
            <QuantityControl
              value={quantity}
              max={Math.max(available, 1)}
              onChange={(q) => setQuantity(Math.max(1, Math.min(q, available)))}
            />
            <button
              onClick={handleAdd}
              disabled={available <= 0}
              className="flex-1 rounded-xl bg-indigo-600 px-8 py-3 font-semibold text-white transition hover:bg-indigo-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-slate-300 sm:flex-none"
            >
              Add to cart
            </button>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-4 rounded-2xl bg-white p-6 text-sm ring-1 ring-slate-200">
            {[
              ['Category', capitalize(product.category)],
              ['Shipping', product.shippingInformation],
              ['Warranty', product.warrantyInformation],
              ['Returns', product.returnPolicy],
            ]
              .filter(([, value]) => value)
              .map(([label, value]) => (
                <div key={label}>
                  <dt className="text-slate-500">{label}</dt>
                  <dd className="font-semibold">{value}</dd>
                </div>
              ))}
          </dl>
        </div>
      </div>

      {product.reviews?.length > 0 && (
        <section className="mt-14">
          <h2 className="text-2xl font-bold">Customer reviews</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {product.reviews.map((review, i) => (
              <figure key={i} className="rounded-2xl bg-white p-6 ring-1 ring-slate-200">
                <Rating value={review.rating} />
                <blockquote className="mt-3 text-slate-700">“{review.comment}”</blockquote>
                <figcaption className="mt-4 text-sm font-semibold">{review.reviewerName}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

function DetailsSkeleton() {
  return (
    <div className="grid animate-pulse gap-10 lg:grid-cols-2">
      <div className="aspect-square rounded-3xl bg-slate-200" />
      <div className="space-y-4">
        <div className="h-4 w-24 rounded bg-slate-200" />
        <div className="h-8 w-3/4 rounded bg-slate-200" />
        <div className="h-10 w-40 rounded bg-slate-200" />
        <div className="h-24 rounded bg-slate-200" />
        <div className="h-12 w-60 rounded bg-slate-200" />
      </div>
    </div>
  )
}
