// app/categories/[slug]/page.tsx
import { notFound } from 'next/navigation'
import { getCategory, getSEOPages, getMetafieldValue } from '@/lib/cosmic'
import PageCard from '@/components/PageCard'

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const category = await getCategory(slug)
  if (!category) return { title: 'Category Not Found' }
  return {
    title: `${getMetafieldValue(category.metadata?.name) || category.title} - Truthfinder`,
    description: getMetafieldValue(category.metadata?.description)
  }
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const category = await getCategory(slug)
  if (!category) notFound()

  const allPages = await getSEOPages()
  const relatedPages = allPages.filter(p => p.metadata?.category?.id === category.id)

  const name = getMetafieldValue(category.metadata?.name) || category.title
  const description = getMetafieldValue(category.metadata?.description)
  const keywords = getMetafieldValue(category.metadata?.seo_keywords)

  return (
    <div>
      <section className="bg-gradient-to-br from-brand-800 to-brand-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="inline-block px-3 py-1 bg-white/10 rounded-full text-sm font-medium mb-4">
            Category
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{name}</h1>
          {description && <p className="text-xl text-brand-100 max-w-3xl">{description}</p>}
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {keywords && (
          <div className="mb-10">
            <h2 className="text-sm font-semibold text-gray-500 uppercase mb-2">Related Topics</h2>
            <p className="text-gray-700">{keywords}</p>
          </div>
        )}

        {relatedPages.length > 0 ? (
          <>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Articles in this category</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedPages.map(page => (
                <PageCard key={page.id} page={page} />
              ))}
            </div>
          </>
        ) : (
          <p className="text-gray-600">No articles in this category yet.</p>
        )}
      </div>
    </div>
  )
}