import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { getArticleBySlug } from '@/lib/site-data'
import { BRAND_NAME, COMPANY_NAME, SITE_URL } from '@/lib/supabase'
import { JsonLd } from '@/components/JsonLd'

export const revalidate = 60

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const article = await getArticleBySlug(slug)
  if (!article) return { title: 'Article Not Found' }
  const safeTitle = article.title.length <= 54 ? article.title : `${article.title.slice(0, 51).trim()}...`
  return {
    title: safeTitle,
    description: (article.summary || article.title).slice(0, 155),
    alternates: { canonical: `${SITE_URL}/news/${article.slug}` },
    openGraph: {
      type: 'article',
      title: `${safeTitle} | Walle`,
      description: (article.summary || article.title).slice(0, 155),
      images: article.featured_image ? [{ url: article.featured_image, alt: article.title }] : [],
    },
  }
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const article = await getArticleBySlug(slug)
  if (!article) notFound()

  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.summary || article.title,
    image: article.featured_image ? [article.featured_image] : undefined,
    datePublished: article.published_at || article.created_at,
    author: { '@type': 'Organization', name: COMPANY_NAME },
    publisher: { '@type': 'Organization', name: COMPANY_NAME },
  }

  const paragraphs = (article.content || '')
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean)

  return (
    <article className="bg-white">
      <JsonLd data={articleLd} />

      <div className="border-b border-stone-200 bg-[#FAF8F5]">
        <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-14">
          <Link
            href="/news"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8B2626] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to News
          </Link>
          <h1 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
            {article.title}
          </h1>
          <div className="mt-3 flex items-center gap-3 text-xs text-stone-500">
            <span>{COMPANY_NAME}</span>
            <span>&middot;</span>
            <time>{(article.published_at || article.created_at || '').slice(0, 10)}</time>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-14">
        {article.featured_image && (
          <div className="mb-8 overflow-hidden rounded-2xl border border-stone-200">
            <img
              src={article.featured_image}
              alt={article.title}
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
        )}

        <div className="space-y-5 text-base leading-relaxed text-stone-700">
          {paragraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-stone-200 bg-[#FAF8F5] p-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-lg font-bold text-stone-900">
              Need OEM/ODM Steel-Wood Furniture Pricing?
            </h2>
            <p className="text-sm text-stone-600">
              Contact our Changzhou factory team for product specifications and container quotes.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-lg bg-[#8B2626] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#6D1B1B] shrink-0"
          >
            Request Quote
          </Link>
        </div>
      </div>
    </article>
  )
}
