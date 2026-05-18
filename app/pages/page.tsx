import { getSEOPages } from '@/lib/cosmic'
import PageCard from '@/components/PageCard'

export const metadata = {
  title: 'All Articles - Truthfinder',
  description: 'Browse all SEO articles and resources.'
}

export default async function PagesIndexPage() {
  const pages = await getSEOPages()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-gray-900">All Articles</h1>
        <p className="text-gray-600 mt-2">In-depth guides and resources</p>
      </div>
      {pages.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pages.map(page => (
            <PageCard key={page.id} page={page} />
          ))}
        </div>
      ) : (
        <p className="text-gray-600">No articles available.</p>
      )}
    </div>
  )
}