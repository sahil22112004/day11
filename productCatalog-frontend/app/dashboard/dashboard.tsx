'use client'
import { useEffect } from 'react'
import "./dashboard.css"
import Card from "./card/card"
import { useSelector, useDispatch } from "react-redux"
import { RootState, AppDispatch } from "../redux/store"
import { loadProducts, setSearch, setCategory } from "../redux/slices/productSlice"

function Dashboard() {
  const dispatch = useDispatch<AppDispatch>()
  const { products, loading, hasMore, skip, title, category } = useSelector((state: RootState) => state.product)

  useEffect(() => {
    dispatch(loadProducts({ skip: 0, title: "", category: "" }))
  }, [])

  function handleSearch(e: any) {
    dispatch(setSearch(e.target.value))
    dispatch(loadProducts({ skip: 0, title: e.target.value, category }))
  }

  function handleCategory(e: any) {
    const c = e.target.value
    dispatch(setCategory(c))
    dispatch(loadProducts({ skip: 0, title, category: c }))
  }

  function loadMore() {
    dispatch(loadProducts({ skip, title, category }))
  }

  function onScroll() {
    if (window.innerHeight + window.scrollY + 1 >= document.body.scrollHeight) {
      if (!loading && hasMore) loadMore()
    }
  }

  useEffect(() => {
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [skip, title, category, loading, hasMore])

  return (
    <>
      <header>
        <h1>DashBoard</h1>

        <input
          type="text"
          placeholder="Search products..."
          value={title}
          onChange={handleSearch}
        />

        <select
          value={category}
          onChange={handleCategory}
          className="category-dropdown"
        >
          <option value="">All</option>
          <option value="beauty">Beauty</option>
          <option value="grocires">Grocires</option>
        </select>
      </header>

      <main>
        {products?.length > 0 ? (
          products.map((product: any) => <Card key={product.id} product={product} />)
        ) : (
          <p>No products found</p>
        )}
      </main>

      {loading && <p style={{ textAlign: "center" }}>Loading...</p>}

      <footer>Ecommerce site</footer>
    </>
  )
}

export default Dashboard
