export interface Product {
  id: number
  title: string
  thumbnail: string
  price: number
  description: string
  category: string
}

export interface ProductState {
  items: Product[]
  loading: boolean
  error: string | null
  skip: number
  hasMore: boolean
  title: string
  category: string
}
