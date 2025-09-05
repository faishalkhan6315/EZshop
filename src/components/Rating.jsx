export default function Rating({ value = 0, count = 0 }) {
  const full = Math.floor(value)
  const half = value - full >= 0.5
  const stars = Array.from({ length: 5 }, (_, i) => {
    if (i < full) return '★'
    if (i === full && half) return '☆'
    return '✩'
  })
  return (
    <div className="text-yellow-500 text-sm">
      <span className="mr-2">{stars.join(' ')}</span>
      <span className="text-palette-teal">({count})</span>
    </div>
  )
}