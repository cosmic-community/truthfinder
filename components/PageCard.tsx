import Link from 'next/link'
import { SEOPage } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function PageCard({ page }: { page: SEOPage }) {
  const title = getMetafieldValue(page.metadata?.page_title) || page.title
  const headline = getMetafieldValue(page.metadata?.hero_headline)
  const description = getMetafieldValue(page.metadata?.meta_description) || getMetafieldValue(page.metadata?.hero_subheadline)
  const image = page.metadata?.featured_image
  const category = page.metadata?.category

  return (
    <Link href={`/pages/${page.slug}`} className="group block bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-xl transition-all">
      {image && (
        <div className="aspect-video bg-gray-200 overflow-hidden">
          <img
            src={`${image.imgix_url}?w=800&h=450&fit=crop&auto=format,compress`}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      )}
      <div className="p-6">
        {category && (
          <div className="text-xs font-semibold text-brand-600 uppercase tracking-wide mb-2">
            {getMetafieldValue(category.metadata?.name) || category.title}
          </div>
        )}
        <h3 className="text-xl font-bold text-gray-900 group-hover:text-brand-700 transition-colors mb-2 line-clamp-2">
          {headline || title}
        </h3>
        {description && <p className="text-gray-600 text-sm line-clamp-3">{description}</p>}
      </div>
    </Link>
  )
}