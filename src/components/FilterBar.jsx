export default function FilterBar({ q, setQ, sort, setSort, category, setCategory, categories }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg border border-palette-lavender p-4 flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
      <input
        type="search"
        placeholder="Search products..."
        className="border border-palette-lavender rounded-xl px-3 py-2 flex-1 focus:outline-none focus:ring-2 focus:ring-palette-teal focus:border-transparent"
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      <select className="border border-palette-lavender rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-palette-teal focus:border-transparent" value={category} onChange={e=>setCategory(e.target.value)}>
        <option value="">All Categories</option>
        {categories?.map(c => <option key={c} value={c}>{c}</option>)}
      </select>
      <select className="border border-palette-lavender rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-palette-teal focus:border-transparent" value={sort} onChange={e=>setSort(e.target.value)}>
        <option value="relevance">Sort: Relevance</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
        <option value="rating-desc">Rating: High to Low</option>
      </select>
    </div>
  )
}