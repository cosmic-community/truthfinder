// app/locations/[slug]/page.tsx
import { notFound } from 'next/navigation'
import { getLocation, getSEOPages, getMetafieldValue } from '@/lib/cosmic'
import PageCard from '@/components/PageCard'

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const location = await getLocation(slug)
  if (!location) return { title: 'Location Not Found' }
  const name = getMetafieldValue(location.metadata?.location_name) || location.title
  return {
    title: `${name} Public Records - Truthfinder`,
    description: getMetafieldValue(location.metadata?.overview)?.slice(0, 160)
  }
}

export default async function LocationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const location = await getLocation(slug)
  if (!location) notFound()

  const allPages = await getSEOPages()
  const relatedPages = allPages.filter(p => p.metadata?.related_location?.id === location.id)

  const name = getMetafieldValue(location.metadata?.location_name) || location.title
  const locationType = getMetafieldValue(location.metadata?.location_type)
  const stateAbbr = getMetafieldValue(location.metadata?.state_abbr)
  const population = location.metadata?.population
  const overview = getMetafieldValue(location.metadata?.overview)
  const image = location.metadata?.featured_image

  return (
    <div>
      <section className="relative bg-brand-900 text-white overflow-hidden">
        {image && (
          <div className="absolute inset-0 opacity-30">
            <img
              src={`${image.imgix_url}?w=2400&h=800&fit=crop&auto=format,compress`}
              alt={name}
              className="w-full h-full object-cover"
            />
          </div>
        )}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="flex flex-wrap gap-2 mb-4">
            {locationType && (
              <span className="inline-block px-3 py-1 bg-white/10 backdrop-blur rounded-full text-sm font-medium">
                {locationType}
              </span>
            )}
            {stateAbbr && (
              <span className="inline-block px-3 py-1 bg-accent-500 rounded-full text-sm font-semibold">
                {stateAbbr}
              </span>
            )}
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-4">{name}</h1>
          {population && (
            <p className="text-xl text-brand-100">
              Population: <span className="font-semibold">{population.toLocaleString()}</span>
            </p>
          )}
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {overview && (
          <div className="prose prose-lg max-w-none mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Overview</h2>
            <p className="text-gray-700 leading-relaxed">{overview}</p>
          </div>
        )}

        {relatedPages.length > 0 && (
          <>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Articles about {name}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedPages.map(page => (
                <PageCard key={page.id} page={page} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}