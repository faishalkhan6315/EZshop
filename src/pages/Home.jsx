import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard.jsx'
import { useEffect, useState, useMemo } from 'react'
import { getProducts } from '../utils/api.js'

export default function Home() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [slide, setSlide] = useState(0)

  useEffect(() => {
    (async () => {
      try {
        const all = await getProducts()
        setProducts(all)
      } catch (e) {
        console.error(e)
      } finally {
        setLoading(false)
      }
    })()
  }, [])

  const top5 = useMemo(() => {
    return [...products]
      .sort((a, b) => (b.ratingCount || 0) - (a.ratingCount || 0))
      .slice(0, 5)
  }, [products])

  useEffect(() => {
    if (!top5.length) return
    const id = setInterval(() => {
      setSlide((s) => (s + 1) % top5.length)
    }, 3000)
    return () => clearInterval(id)
  }, [top5])

  const featured = useMemo(() => products.slice(0, 8), [products])

  return (
    <section className="container mx-auto container-max px-4 py-8">
      {/* Top 5 slider */}
      <div className="relative h-60 sm:h-72 md:h-80 rounded-2xl overflow-hidden mb-8 border border-palette-lavender">
        {top5.length ? (
          <>
            <img
              src={top5[slide].image}
              alt={top5[slide].name}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
            {/* Caption bottom-left */}
            <div className="absolute left-4 bottom-4 sm:left-6 sm:bottom-6 text-left">
              <h2 className="text-white text-lg sm:text-2xl md:text-3xl font-bold drop-shadow">{top5[slide].name}</h2>
              <Link
                to={`/product/${top5[slide].id}`}
                className="mt-2 inline-block border border-white/80 text-white rounded-xl px-4 py-2 hover:bg-white/90 hover:text-palette-dark transition-colors"
              >
                View Product
              </Link>
            </div>
            {/* Dots bottom-right */}
            <div className="absolute bottom-3 right-3 flex gap-2">
              {top5.map((_, i) => (
                <button key={i} onClick={() => setSlide(i)} className={`h-2 w-2 rounded-full ${i===slide? 'bg-white' : 'bg-white/50'}`} />
              ))}
            </div>
          </>
        ) : (
          <div className="w-full h-full bg-gradient-to-r from-palette-cream to-palette-lavender" />
        )}
      </div>

      <h2 className="text-xl font-semibold mb-4 text-palette-dark">Featured Products</h2>
      {loading ? <p className="text-palette-teal">Loading...</p> : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {featured.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </section>
  )
}