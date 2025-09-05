import { useParams, Link } from 'react-router-dom'

export default function OrderConfirmation() {
  const { orderId } = useParams()
  return (
    <section className="container mx-auto container-max px-4 py-16 text-center">
      <h1 className="text-3xl font-bold mb-2 text-palette-dark">Thank you!</h1>
      <p className="text-palette-teal">Your order <span className="font-semibold text-palette-dark">#{orderId}</span> has been placed.</p>
      <Link to="/shop" className="inline-block mt-6 border border-palette-teal rounded-xl px-4 py-2 text-palette-teal hover:bg-palette-teal hover:text-white transition-colors">Continue Shopping</Link>
    </section>
  )
}