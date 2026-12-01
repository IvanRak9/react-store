// Thin API layer over the free DummyJSON API (https://dummyjson.com/docs/products).
// Components never call fetch() directly — they use these functions.

const BASE_URL = 'https://dummyjson.com'

async function request(path, { signal } = {}) {
  const res = await fetch(`${BASE_URL}${path}`, { signal })
  if (!res.ok) throw new Error(`Request failed: ${res.status}`)
  return res.json()
}

// All products with only the fields the catalog needs (~200 items, one request).
// Filtering, sorting and pagination are done on the client.
export async function getProducts({ signal } = {}) {
  const fields = 'title,price,discountPercentage,rating,stock,brand,category,thumbnail'
  const data = await request(`/products?limit=0&select=${fields}`, { signal })
  return data.products
}

export function getProduct(id, { signal } = {}) {
  return request(`/products/${id}`, { signal })
}

export function getCategories({ signal } = {}) {
  return request('/products/categories', { signal })
}
