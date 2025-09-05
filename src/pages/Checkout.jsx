import { useState } from 'react'
import { useCart } from '../context/CartContext.jsx'
import { createOrder } from '../utils/api.js'
import { useNavigate } from 'react-router-dom'

export default function Checkout() {
  const { items, totalPrice, clearCart } = useCart()
  const [address, setAddress] = useState('')
  const [city, setCity] = useState('')
  const [pin, setPin] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const placeOrder = async () => {
    setLoading(true)
    try {
      const order = await createOrder({
        items,
        total: totalPrice,
        shipping: { address, city, pin },
        status: 'paid',
        createdAt: new Date().toISOString()
      })
      clearCart()
      navigate(`/order-confirmation/${order.id}`)
    } catch (e) {
      alert(e.message || 'Failed to place order')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="container mx-auto container-max px-4 py-8 grid md:grid-cols-2 gap-8">
      <div className="bg-white rounded-2xl shadow-lg border border-palette-lavender p-6">
        <h2 className="text-xl font-semibold mb-4 text-palette-dark">Shipping Details</h2>
        <div className="space-y-3">
          <input className="w-full border border-palette-lavender rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-palette-teal focus:border-transparent" placeholder="Address" value={address} onChange={e=>setAddress(e.target.value)} />
          <input className="w-full border border-palette-lavender rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-palette-teal focus:border-transparent" placeholder="City" value={city} onChange={e=>setCity(e.target.value)} />
          <input className="w-full border border-palette-lavender rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-palette-teal focus:border-transparent" placeholder="PIN Code" value={pin} onChange={e=>setPin(e.target.value)} />
        </div>
      </div>
      <div className="bg-white rounded-2xl shadow-lg border border-palette-lavender p-6 h-fit">
        <h2 className="text-xl font-semibold mb-4 text-palette-dark">Order Summary</h2>
        <ul className="space-y-2">
          {items.map(i => (
            <li key={i.id} className="flex items-center justify-between">
              <span className="text-palette-dark">{i.name} × {i.qty}</span>
              <span className="text-palette-dark">₹{i.qty * i.price}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex items-center justify-between font-bold">
          <span className="text-palette-dark">Total</span><span className="text-palette-dark">₹{totalPrice}</span>
        </div>
        <button
          disabled={loading || !items.length}
          onClick={placeOrder}
          className="w-full mt-4 border border-palette-teal rounded-xl px-4 py-2 text-palette-teal hover:bg-palette-teal hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Placing order...' : 'Place Order'}
        </button>
      </div>
    </section>
  )
}