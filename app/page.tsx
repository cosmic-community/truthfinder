import Link from 'next/link'
import { getCategories, getLocations, getSEOPages, getMetafieldValue } from '@/lib/cosmic'
import LocationCard from '@/components/LocationCard'
import CategoryCard from '@/components/CategoryCard'
import PageCard from '@/components/PageCard'

export default async function HomePage() {
  const [categories, locations, pages] = await Promise.all([
    getCategories(),
    getLocations(),
    getSEOPages()
  ])

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Discover Public Records Across America
            </h1>
            <p className="text-xl text-brand-100 mb-8">
              Comprehensive background checks, people search, and public records information for all 50 states.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="#locations" className="bg-accent-500 hover:bg-accent-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
                Browse Locations
              </Link>
              <Link href="#categories" className="bg-white/10 hover:bg-white/20 backdrop-blur text-white px-8 py-3 rounded-lg font-semibold transition-colors border border-white/30">
                Explore Categories
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-brand-700">{locations.length}</div>
              <div className="text-gray-600 mt-1">Locations</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-brand-700">{categories.length}</div>
              <div className="text-gray-600 mt-1">Categories</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-brand-700">{pages.length}</div>
              <div className="text-gray-600 mt-1">SEO Pages</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-brand-700">50</div>
              <div className="text-gray-600 mt-1">States</div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      {categories.length > 0 && (
        <section id="categories" className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-10">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Browse Categories</h2>
              <p className="text-gray-600 mt-2">Find information by topic and category</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {categories.map(category => (
                <CategoryCard key={category.id} category={category} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Locations */}
      {locations.length > 0 && (
        <section id="locations" className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-10">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Explore Locations</h2>
              <p className="text-gray-600 mt-2">Public records by state and city</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {locations.map(location => (
                <LocationCard key={location.id} location={location} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured Pages */}
      {pages.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-10">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Featured Articles</h2>
              <p className="text-gray-600 mt-2">In-depth guides and resources</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pages.slice(0, 6).map(page => (
                <PageCard key={page.id} page={page} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}