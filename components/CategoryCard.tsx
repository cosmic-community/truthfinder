import Link from 'next/link'
import { Category } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function CategoryCard({ category }: { category: Category }) {
  const name = getMetafieldValue(category.metadata?.name) || category.title
  const description = getMetafieldValue(category.metadata?.description)

  return (
    <Link href={`/categories/${category.slug}`} className="group block bg-white rounded-xl border border-gray-200 hover:border-brand-500 hover:shadow-lg transition-all p-6">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-lg bg-brand-100 text-brand-700 flex items-center justify-center text-xl font-bold flex-shrink-0">
          {name.charAt(0)}
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-bold text-gray-900 group-hover:text-brand-700 transition-colors mb-2">
            {name}
          </h3>
          {description && <p className="text-gray-600 text-sm line-clamp-2">{description}</p>}
        </div>
      </div>
    </Link>
  )
}