import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { useMemo, useState } from 'react'

export default function Cart() {
  const { items, totalPrice, setQty, removeFromCart, clearCart } = useCart()
  const [shipping, setShipping] = useState('standard')
  const [promo, setPromo] = useState('')

  const shippingCost = useMemo(() => {
    if (shipping === 'express') return 150
    if (shipping === 'standard') return 50
    return 0
  }, [shipping])

  const discount = useMemo(() => {
    // Simple demo promo: SAVE10 -> 10% off items total
    if (promo.trim().toUpperCase() === 'SAVE10') return Math.round(totalPrice * 0.1)
    return 0
  }, [promo, totalPrice])

  const grandTotal = Math.max(0, totalPrice - discount) + (items.length ? shippingCost : 0)

  const decrement = (id, current) => setQty(id, Math.max(1, current - 1))
  const increment = (id, current) => setQty(id, current + 1)

  return (
    <section className="container mx-auto container-max px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-palette-dark">Shopping Cart</h1>
        <span className="text-sm text-palette-teal">{items.length} Items</span>
      </div>

      {items.length === 0 ? (
        <div className="bg-white rounded-2xl p-8 text-center shadow-lg border border-palette-lavender">
          <p className="text-palette-teal">Your cart is empty.</p>
          <Link to="/shop" className="inline-block mt-4 border border-palette-teal rounded-xl px-4 py-2 text-palette-teal hover:bg-palette-teal hover:text-white transition-colors">Continue Shopping</Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Items Table */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg border border-palette-lavender">
            <div className="hidden md:grid grid-cols-12 px-6 py-4 text-xs uppercase tracking-wide text-palette-teal border-b border-palette-lavender">
              <div className="col-span-6">Product Details</div>
              <div className="col-span-2 text-center">Quantity</div>
              <div className="col-span-2 text-right">Price</div>
              <div className="col-span-2 text-right">Total</div>
            </div>

            <div className="divide-y divide-palette-lavender">
              {items.map(item => (
                <div key={item.id} className="grid grid-cols-12 items-center px-4 md:px-6 py-4 gap-3">
                  <div className="col-span-12 md:col-span-6 flex items-center gap-4">
                    <img src={item.image} alt={item.name} className="w-16 h-16 md:w-20 md:h-20 object-cover rounded-xl" />
                    <div>
                      <div className="font-semibold text-palette-dark">{item.name}</div>
                      <button className="text-xs text-red-600 hover:text-red-700 mt-1" onClick={() => removeFromCart(item.id)}>Remove</button>
                    </div>
                  </div>

                  <div className="col-span-6 md:col-span-2 flex md:justify-center">
                    <div className="inline-flex items-center rounded-lg border border-palette-lavender overflow-hidden">
                      <button aria-label="Decrease" className="px-3 py-2 text-palette-dark hover:bg-palette-cream" onClick={() => decrement(item.id, item.qty)}>-</button>
                      <input type="number" min="1" value={item.qty} onChange={e=>setQty(item.id, Number(e.target.value))} className="w-14 text-center px-2 py-2 border-x border-palette-lavender focus:outline-none" />
                      <button aria-label="Increase" className="px-3 py-2 text-palette-dark hover:bg-palette-cream" onClick={() => increment(item.id, item.qty)}>+</button>
                    </div>
                  </div>

                  <div className="col-span-3 md:col-span-2 text-right text-palette-dark">₹{item.price}</div>
                  <div className="col-span-3 md:col-span-2 text-right font-semibold text-palette-dark">₹{item.price * item.qty}</div>
                </div>
              ))}
            </div>

            <div className="px-4 md:px-6 py-4 flex items-center justify-between">
              <button className="text-sm text-palette-teal hover:text-palette-dark" onClick={clearCart}>Clear Cart</button>
              <Link to="/shop" className="text-sm text-palette-teal hover:text-palette-dark">← Continue Shopping</Link>
            </div>
          </div>

          {/* Summary */}
          <aside className="bg-white rounded-2xl shadow-lg border border-palette-lavender p-6 h-fit">
            <h2 className="text-lg font-semibold text-palette-dark mb-4">Order Summary</h2>

            <div className="flex items-center justify-between text-sm py-2">
              <span className="text-palette-teal">Items {items.length}</span>
              <span className="text-palette-dark">₹{totalPrice}</span>
            </div>

            <div className="mt-3">
              <label className="text-sm text-palette-teal">Shipping</label>
              <select value={shipping} onChange={e=>setShipping(e.target.value)} className="mt-1 w-full border border-palette-lavender rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-palette-teal focus:border-transparent">
                <option value="free">Free Delivery - ₹0</option>
                <option value="standard">Standard Delivery - ₹50</option>
                <option value="express">Express Delivery - ₹150</option>
              </select>
            </div>

            <div className="mt-4">
              <label className="text-sm text-palette-teal">Promo Code</label>
              <div className="flex gap-2 mt-1">
                <input value={promo} onChange={e=>setPromo(e.target.value)} placeholder="Enter your code" className="flex-1 border border-palette-lavender rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-palette-teal focus:border-transparent" />
                <button className="px-4 rounded-xl bg-palette-dark text-white hover:opacity-90">Apply</button>
              </div>
              {discount > 0 && <p className="text-xs text-palette-teal mt-1">Code applied: -₹{discount}</p>}
            </div>

            <div className="border-t border-palette-lavender my-4"></div>

            <div className="flex items-center justify-between text-sm py-1">
              <span className="text-palette-teal">Shipping</span>
              <span className="text-palette-dark">₹{items.length ? shippingCost : 0}</span>
            </div>
            <div className="flex items-center justify-between text-lg font-bold py-2">
              <span className="text-palette-dark">Total Cost</span>
              <span className="text-palette-dark">₹{grandTotal}</span>
            </div>

            <Link to="/checkout" className="block mt-4 text-center bg-palette-teal text-white rounded-xl px-4 py-3 hover:opacity-90">Checkout</Link>
          </aside>
        </div>
      )}
    </section>
  )
}