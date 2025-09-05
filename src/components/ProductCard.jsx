import { Link } from 'react-router-dom'
import Rating from './Rating.jsx'
import { useCart } from '../context/CartContext.jsx'

export default function ProductCard({ product }) {
  const { addToCart } = useCart()

  const handleAdd = () => {
    addToCart(product, 1)
    if (window.__toasts) window.__toasts.push(`${product.name} added to cart`)
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-palette-lavender p-3 flex flex-col hover:shadow-xl transition-shadow">
      <Link to={`/product/${product.id}`}>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover rounded-xl"
          loading="lazy"
        />
      </Link>
      <div className="pt-3 flex-1 flex flex-col">
        <Link to={`/product/${product.id}`} className="font-semibold line-clamp-2 text-palette-dark hover:text-palette-teal transition-colors">
          {product.name}
        </Link>
        <Rating value={product.rating} count={product.ratingCount} />
        <div className="mt-auto flex items-center justify-between gap-2">
          <span className="text-lg font-bold text-palette-dark">₹{product.price}</span>
          <div className="flex items-center gap-2">
            <button
              onClick={handleAdd}
              className="text-sm border border-palette-teal rounded-xl px-3 py-1 text-palette-teal hover:bg-palette-teal hover:text-white transition-colors"
            >
              Add to Cart
            </button>
            <Link
              to={`/product/${product.id}`}
              className="text-sm border border-palette-lavender rounded-xl px-3 py-1 hover:bg-palette-cream text-palette-dark transition-colors"
            >
              View
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}