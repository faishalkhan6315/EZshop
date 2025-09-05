import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getProductById } from '../utils/api.js'
import { useCart } from '../context/CartContext.jsx'
import Rating from '../components/Rating.jsx'

export default function ProductDetails() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [qty, setQty] = useState(1)
  const { addToCart } = useCart()

  useEffect(() => {
    (async () => {
      try {
        const p = await getProductById(id)
        setProduct(p)
      } catch (e) {
        console.error(e)
      } finally {
        setLoading(false)
      }
    })()
  }, [id])

  if (loading) return <div className="container mx-auto container-max px-4 py-8 text-palette-teal">Loading...</div>
  if (!product) return <div className="container mx-auto container-max px-4 py-8 text-palette-teal">Not found</div>

  const handleAdd = () => {
    addToCart(product, qty)
    if (window.__toasts) window.__toasts.push(`${product.name} added to cart`)
  }

  return (
    <section className="container mx-auto container-max px-4 py-8 grid md:grid-cols-2 gap-8">
      <img src={product.image} alt={product.name} className="w-full rounded-2xl shadow-lg border border-palette-lavender" />
      <div>
        <h1 className="text-2xl font-bold text-palette-dark">{product.name}</h1>
        <Rating value={product.rating} count={product.ratingCount} />
        <p className="text-palette-teal my-3">{product.description}</p>
        <div className="text-2xl font-bold mb-4 text-palette-dark">₹{product.price}</div>
        <div className="flex items-center gap-3">
          <input type="number" min="1" value={qty} onChange={e=>setQty(Number(e.target.value))} className="w-20 border border-palette-lavender rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-palette-teal focus:border-transparent" />
          <button className="border border-palette-teal rounded-xl px-4 py-2 hover:bg-palette-teal hover:text-white text-palette-teal transition-colors" onClick={handleAdd}>
            Add to Cart
          </button>
        </div>
        <p className="mt-3 text-sm text-palette-teal">Availability: {product.stock > 0 ? 'In stock' : 'Out of stock'}</p>
      </div>
    </section>
  )
}