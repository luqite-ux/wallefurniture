import type { Metadata } from 'next'
import Link from 'next/link'
import { getArticles } from '@/lib/site-data'
import { COMPANY_NAME, SITE_URL } from '@/lib/supabase'

export const revalidate = 60

const R2_BASE =
  'https://pub-c7a22068052144a5805830c30d280128.r2.dev/tenants/951e96f6-bd77-4a57-8f4f-7cdd32040b0d'

export const metadata: Metadata = {
  title: 'Industry News & Steel-Wood Furniture Guides',
  description: `Manufacturing insights, ergonomic office trends, and OEM furniture sourcing guides from ${COMPANY_NAME}.`,
  alternates: { canonical: `${SITE_URL}/news` },
}

export default async function NewsPage() {
  const articles = await getArticles()

  return (
    <div className="bg-white min-h-screen">
      <section className="relative overflow-hidden bg-stone-900 text-white">
        <div className="absolute inset-0">
          <img
            src={`${R2_BASE}/orig-bg-174326598.webp`}
            alt="Industry News & Guides"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-18 sm:px-6 lg:px-8 lg:py-22">
          <nav aria-label="Breadcrumb" className="text-xs font-medium tracking-wider text-stone-300 uppercase">
            <Link href="/" className="hover:text-white">
              HOME
            </Link>
            <span className="mx-2">&gt;</span>
            <span className="text-white">NEWS</span>
          </nav>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            News and Information
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-stone-200">
            Updates from our Changzhou factory along with B2B guides on steel-wood furniture engineering, flat-pack export packaging, and ergonomic workspace design.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {articles.length === 0 ? (
          <div className="rounded-xl border border-stone-200 bg-stone-50 p-12 text-center">
            <p className="text-base font-semibold text-stone-900">No published articles yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.slice(0, 9).map((article) => (
              <article
                key={article.id}
                className="flex h-full flex-col overflow-hidden rounded-xl border border-stone-200 bg-white transition-shadow hover:shadow-md"
              >
                <Link
                  href={`/news/${article.slug}`}
                  className="aspect-[16/10] w-full overflow-hidden bg-stone-100 block"
                >
                  {article.featured_image ? (
                    <img
                      src={article.featured_image}
                      alt={article.title}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  ) : null}
                </Link>
                <div className="flex flex-1 flex-col p-5">
                  <time className="text-xs text-stone-400">
                    {(article.published_at || article.created_at || '').slice(0, 10)}
                  </time>
                  <h2 className="mt-2 line-clamp-2 font-display text-base font-bold text-stone-900">
                    <Link href={`/news/${article.slug}`} className="hover:text-[#8B2626]">
                      {article.title}
                    </Link>
                  </h2>
                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-stone-600">
                    {article.summary}
                  </p>
                  <Link
                    href={`/news/${article.slug}`}
                    className="mt-auto pt-4 inline-flex items-center text-xs font-semibold text-[#8B2626] hover:underline"
                  >
                    more &gt;
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
