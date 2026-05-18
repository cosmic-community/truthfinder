import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-brand-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🔍</span>
              <span className="text-xl font-bold">Truthfinder</span>
            </div>
            <p className="text-brand-200 text-sm">
              Public records, background checks, and people search information.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-3">Explore</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/categories" className="text-brand-200 hover:text-white transition-colors">Categories</Link></li>
              <li><Link href="/locations" className="text-brand-200 hover:text-white transition-colors">Locations</Link></li>
              <li><Link href="/pages" className="text-brand-200 hover:text-white transition-colors">Articles</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-3">Resources</h3>
            <ul className="space-y-2 text-sm">
              <li><span className="text-brand-200">Background Checks</span></li>
              <li><span className="text-brand-200">Public Records</span></li>
              <li><span className="text-brand-200">People Search</span></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-3">About</h3>
            <p className="text-brand-200 text-sm">
              Trusted information across all 50 states.
            </p>
          </div>
        </div>
        <div className="border-t border-brand-800 mt-8 pt-8 text-center text-sm text-brand-300">
          © {new Date().getFullYear()} Truthfinder. All rights reserved.
        </div>
      </div>
    </footer>
  )
}