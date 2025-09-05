import { createContext, useContext, useEffect, useMemo, useReducer } from 'react'

const CartContext = createContext()

const initial = (() => {
  try {
    const raw = localStorage.getItem('cart')
    return raw ? JSON.parse(raw) : {items: []}
  } catch {
    return {items: []}
  }
})()

function reducer(state, action) {
  switch(action.type) {
    case 'ADD': {
      const { product, qty = 1 } = action
      const existing = state.items.find(i => i.id === product.id)
      let items
      if (existing) {
        items = state.items.map(i => i.id === product.id ? {...i, qty: Math.min(i.qty + qty, product.stock || 99)} : i)
      } else {
        items = [...state.items, { id: product.id, name: product.name, price: product.price, image: product.image, qty }]
      }
      return { ...state, items }
    }
    case 'REMOVE': {
      return { ...state, items: state.items.filter(i => i.id !== action.id) }
    }
    case 'SET_QTY': {
      const { id, qty } = action
      return { ...state, items: state.items.map(i => i.id === id ? {...i, qty: Math.max(1, qty)} : i) }
    }
    case 'CLEAR': return { items: [] }
    default: return state
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initial)

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(state))
  }, [state])

  const totalQty = useMemo(() => state.items.reduce((s, i) => s + i.qty, 0), [state])
  const totalPrice = useMemo(() => state.items.reduce((s, i) => s + i.qty * i.price, 0), [state])

  const value = {
    items: state.items,
    totalQty,
    totalPrice,
    addToCart: (product, qty=1) => dispatch({ type: 'ADD', product, qty }),
    removeFromCart: (id) => dispatch({ type: 'REMOVE', id }),
    setQty: (id, qty) => dispatch({ type: 'SET_QTY', id, qty }),
    clearCart: () => dispatch({ type: 'CLEAR' }),
  }
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => useContext(CartContext)