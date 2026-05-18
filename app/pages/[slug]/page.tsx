// app/pages/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getSEOPage, getMetafieldValue } from '@/lib/cosmic'
import FAQSection from '@/components/FAQSection'

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const page = await getSEOPage(slug)
  if (!page) return { title: 'Page Not Found' }
  return {
    title: getMetafieldValue(page.metadata?.meta_title) || page.title,
    description: getMetafieldValue(page.metadata?.meta_description),
    keywords: getMetafieldValue(page.metadata?.focus_keyword)
  }
}

export default async function SEOPageView({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const page = await getSEOPage(slug)
  if (!page) notFound()

  const headline = getMetafieldValue(page.metadata?.hero_headline) || page.title
  const subheadline = getMetafieldValue(page.metadata?.hero_subheadline)
  const image = page.metadata?.featured_image
  const bodyContent = getMetafieldValue(page.metadata?.body_content)
  const faqs = page.metadata?.faqs || []
  const ctaText = getMetafieldValue(page.metadata?.cta_text)
  const ctaUrl = getMetafieldValue(page.metadata?.cta_url)
  const category = page.metadata?.category
  const location = page.metadata?.related_location

  return (
    <article>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-brand-900 to-brand-700 text-white overflow-hidden">
        {image && (
          <div className="absolute inset-0 opacity-25">
            <img
              src={`${image.imgix_url}?w=2400&h=800&fit=crop&auto=format,compress`}
              alt={headline}
              className="w-full h-full object-cover"
            />
          </div>
        )}
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="flex flex-wrap gap-2 mb-6">
            {category && (
              <Link href={`/categories/${category.slug}`} className="inline-block px-3 py-1 bg-white/10 hover:bg-white/20 backdrop-blur rounded-full text-sm font-medium transition-colors">
                {getMetafieldValue(category.metadata?.name) || category.title}
              </Link>
            )}
            {location && (
              <Link href={`/locations/${location.slug}`} className="inline-block px-3 py-1 bg-accent-500 hover:bg-accent-600 rounded-full text-sm font-semibold transition-colors">
                📍 {getMetafieldValue(location.metadata?.location_name) || location.title}
              </Link>
            )}
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">{headline}</h1>
          {subheadline && <p className="text-xl text-brand-100">{subheadline}</p>}
        </div>
      </section>

      {/* Body */}
      {bodyContent && (
        <section className="py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-a:text-brand-600 hover:prose-a:text-brand-800" dangerouslySetInnerHTML={{ __html: bodyContent }} />
          </div>
        </section>
      )}

      {/* FAQ */}
      {faqs.length > 0 && <FAQSection faqs={faqs} />}

      {/* CTA */}
      {ctaText && ctaUrl && (
        <section className="bg-gradient-to-br from-accent-500 to-accent-600 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Get Started?</h2>
            <a href={ctaUrl} className="inline-block bg-white text-accent-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-bold text-lg transition-colors">
              {ctaText}
            </a>
          </div>
        </section>
      )}
    </article>
  )
}