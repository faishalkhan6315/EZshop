import { useEffect, useMemo, useState } from 'react'
import ProductCard from '../components/ProductCard.jsx'
import FilterBar from '../components/FilterBar.jsx'
import { getProducts, getCategories } from '../utils/api.js'

export default function Shop() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [q, setQ] = useState('')
  const [sort, setSort] = useState('relevance')
  const [category, setCategory] = useState('')

  useEffect(() => {
    (async () => {
      try {
        const [ps, cs] = await Promise.all([getProducts(), getCategories()])
        setProducts(ps)
        setCategories(cs)
      } catch (e) {
        console.error(e)
      } finally {
        setLoading(false)
      }
    })()
  }, [])

  const filtered = useMemo(() => {
    let list = products.filter(p =>
      (!q || p.name.toLowerCase().includes(q.toLowerCase()) || p.category.toLowerCase().includes(q.toLowerCase())) &&
      (!category || p.category === category)
    )
    if (sort === 'price-asc') list.sort((a,b)=>a.price-b.price)
    if (sort === 'price-desc') list.sort((a,b)=>b.price-a.price)
    if (sort === 'rating-desc') list.sort((a,b)=>b.rating-a.rating)
    return list
  }, [products, q, sort, category])

  return (
    <section className="container mx-auto container-max px-4 py-8">
      <h1 className="text-2xl font-bold mb-4 text-palette-dark">Shop</h1>
      <FilterBar q={q} setQ={setQ} sort={sort} setSort={setSort} category={category} setCategory={setCategory} categories={categories} />
      <div className="mt-4">
        {loading ? <p className="text-palette-teal">Loading...</p> : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>
    </section>
  )
}