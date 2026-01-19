export async function fetchProducts(skip: number, limit: number, title?: string, category?: string) {
  let url = 'http://localhost:4000/products?skip=' + skip + '&limit=' + limit
  if (title) url += '&title=' + title
  if (category) url += '&category=' + category

  const res = await fetch(url)
  const data = await res.json()
  return data
}

export async function fetchProductById(id: string) {
  const res = await fetch('http://localhost:4000/products/product/' + id)
  const data = await res.json()
  return Array.isArray(data) ? data[0] : data
}
