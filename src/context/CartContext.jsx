import { createContext, useContext, useEffect, useMemo, useReducer } from 'react'

const CartContext = createContext(null)
const STORAGE_KEY = 'shoplite-cart'

// ---------- Reducer: all cart logic in one pure function ----------
function cartReducer(items, action) {
  switch (action.type) {
    case 'add': {
      const { product, quantity = 1 } = action
      const existing = items.find((i) => i.id === product.id)
      if (existing) {
        return items.map((i) =>
          i.id === product.id ? { ...i, quantity: Math.min(i.quantity + quantity, i.stock) } : i,
        )
      }
      const { id, title, price, thumbnail, stock } = product
      return [...items, { id, title, price, thumbnail, stock, quantity: Math.min(quantity, stock) }]
    }
    case 'setQuantity':
      return items
        .map((i) => (i.id === action.id ? { ...i, quantity: Math.min(action.quantity, i.stock) } : i))
        .filter((i) => i.quantity > 0)
    case 'remove':
      return items.filter((i) => i.id !== action.id)
    case 'clear':
      return []
    default:
      throw new Error(`Unknown action: ${action.type}`)
  }
}

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? []
  } catch {
    return []
  }
}

// ---------- Provider ----------
export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, [], loadCart)

  // Persist the cart between visits
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // ignore: storage may be unavailable
    }
  }, [items])

  const value = useMemo(() => {
    const count = items.reduce((sum, i) => sum + i.quantity, 0)
    const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0)
    return {
      items,
      count,
      subtotal,
      add: (product, quantity) => dispatch({ type: 'add', product, quantity }),
      setQuantity: (id, quantity) => dispatch({ type: 'setQuantity', id, quantity }),
      remove: (id) => dispatch({ type: 'remove', id }),
      clear: () => dispatch({ type: 'clear' }),
      getQuantity: (id) => items.find((i) => i.id === id)?.quantity ?? 0,
    }
  }, [items])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>')
  return ctx
}
