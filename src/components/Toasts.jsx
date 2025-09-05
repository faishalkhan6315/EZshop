import { useEffect, useState } from 'react'

// Very small global pub/sub for toasts
if (!window.__toasts) {
  window.__toasts = {
    listeners: new Set(),
    push(message) {
      this.listeners.forEach((fn) => fn(message))
    },
    on(fn) { this.listeners.add(fn); return () => this.listeners.delete(fn) }
  }
}

export default function Toasts() {
  const [messages, setMessages] = useState([])

  useEffect(() => {
    const off = window.__toasts.on((msg) => {
      const id = Math.random().toString(36).slice(2)
      setMessages((m) => [...m, { id, text: msg }])
      setTimeout(() => {
        setMessages((m) => m.filter((t) => t.id !== id))
      }, 2500)
    })
    return () => off()
  }, [])

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2">
      {messages.map((t) => (
        <div key={t.id} className="bg-palette-dark text-white rounded-xl shadow-lg px-4 py-2 border border-palette-lavender">
          {t.text}
        </div>
      ))}
    </div>
  )
}
