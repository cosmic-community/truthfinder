import Link from 'next/link'
import { Location } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function LocationCard({ location }: { location: Location }) {
  const name = getMetafieldValue(location.metadata?.location_name) || location.title
  const locationType = getMetafieldValue(location.metadata?.location_type)
  const stateAbbr = getMetafieldValue(location.metadata?.state_abbr)
  const overview = getMetafieldValue(location.metadata?.overview)
  const image = location.metadata?.featured_image

  return (
    <Link href={`/locations/${location.slug}`} className="group block bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-xl transition-all">
      <div className="aspect-video bg-gray-200 overflow-hidden relative">
        {image ? (
          <img
            src={`${image.imgix_url}?w=800&h=450&fit=crop&auto=format,compress`}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-brand-600 to-brand-800 flex items-center justify-center text-white text-5xl">
            📍
          </div>
        )}
        {stateAbbr && (
          <div className="absolute top-3 right-3 bg-accent-500 text-white px-2 py-1 rounded text-xs font-bold">
            {stateAbbr}
          </div>
        )}
      </div>
      <div className="p-6">
        {locationType && (
          <div className="text-xs font-semibold text-brand-600 uppercase tracking-wide mb-1">
            {locationType}
          </div>
        )}
        <h3 className="text-xl font-bold text-gray-900 group-hover:text-brand-700 transition-colors mb-2">
          {name}
        </h3>
        {overview && <p className="text-gray-600 text-sm line-clamp-2">{overview}</p>}
      </div>
    </Link>
  )
}