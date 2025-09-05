export default function Footer() {
  return (
    <footer className="bg-palette-cream border-t border-palette-lavender">
      <div className="container mx-auto container-max px-4 py-8 text-center text-sm text-palette-dark">
        © {new Date().getFullYear()} EZ Shop • Built with React + Tailwind
      </div>
    </footer>
  )
}