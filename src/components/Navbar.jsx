import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useState } from 'react'

export default function Navbar() {
  const { totalQty } = useCart()
  const { user, logout } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="bg-palette-cream border-b border-palette-lavender">
      <div className="container mx-auto container-max px-4 py-3 flex items-center justify-between">
        <Link to="/" className="font-bold text-xl text-palette-dark">EZ Shop</Link>

        <button className="md:hidden border border-palette-teal rounded px-3 py-1 text-palette-teal hover:bg-palette-teal hover:text-white transition-colors" onClick={() => setMenuOpen(v => !v)}>
          Menu
        </button>

        <nav className={`gap-6 items-center md:hidden ${menuOpen ? 'flex flex-col absolute left-0 right-0 top-14 bg-palette-cream p-4 border-t border-palette-lavender' : 'hidden'}`}>
          <NavLink to="/" className="hover:text-palette-teal text-palette-dark transition-colors">Home</NavLink>
          <NavLink to="/shop" className="hover:text-palette-teal text-palette-dark transition-colors">Shop</NavLink>
          <NavLink to="/cart" className="hover:text-palette-teal text-palette-dark transition-colors">Cart ({totalQty})</NavLink>
          {user ? (
            <div className="flex items-center gap-3">
              <NavLink to="/profile" className="hover:text-palette-teal text-palette-dark transition-colors">Hi, {user.displayName || user.email}</NavLink>
              <button className="text-sm border border-palette-teal rounded px-3 py-1 text-palette-teal hover:bg-palette-teal hover:text-white transition-colors" onClick={logout}>Logout</button>
            </div>
          ) : (
            <NavLink to="/auth" className="hover:text-palette-teal text-palette-dark transition-colors">Login</NavLink>
          )}
        </nav>

        <div className="hidden md:flex gap-6 items-center">
          <NavLink to="/" className="hover:text-palette-teal text-palette-dark transition-colors">Home</NavLink>
          <NavLink to="/shop" className="hover:text-palette-teal text-palette-dark transition-colors">Shop</NavLink>
          <NavLink to="/cart" className="hover:text-palette-teal text-palette-dark transition-colors">Cart ({totalQty})</NavLink>
          {user ? (
            <div className="flex items-center gap-3">
              <NavLink to="/profile" className="hover:text-palette-teal text-palette-dark transition-colors">Hi, {user.displayName || user.email}</NavLink>
              <button className="text-sm border border-palette-teal rounded px-3 py-1 text-palette-teal hover:bg-palette-teal hover:text-white transition-colors" onClick={logout}>Logout</button>
            </div>
          ) : (
            <NavLink to="/auth" className="hover:text-palette-teal text-palette-dark transition-colors">Login</NavLink>
          )}
        </div>
      </div>
    </header>
  )
}