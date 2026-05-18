import Link from 'next/link'

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40 backdrop-blur bg-white/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">🔍</span>
            <span className="text-xl font-bold text-brand-900">Truthfinder</span>
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/categories" className="text-gray-700 hover:text-brand-700 font-medium transition-colors">
              Categories
            </Link>
            <Link href="/locations" className="text-gray-700 hover:text-brand-700 font-medium transition-colors">
              Locations
            </Link>
            <Link href="/pages" className="text-gray-700 hover:text-brand-700 font-medium transition-colors">
              Articles
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}