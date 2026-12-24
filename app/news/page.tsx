import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { getArticles } from '@/lib/site-data'
import { COMPANY_NAME, SITE_URL } from '@/lib/supabase'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Industry News & Steel-Wood Furniture Guides',
  description: `Manufacturing insights, ergonomic office trends, and OEM furniture sourcing guides from ${COMPANY_NAME}.`,
  alternates: { canonical: `${SITE_URL}/news` },
}

export default async function NewsPage() {
  const articles = await getArticles()

  return (
    <div className="bg-[#FAF8F5] min-h-screen">
      <section className="relative overflow-hidden bg-stone-950 text-white">
        <div className="absolute inset-0">
          <img
            src="https://pub-c7a22068052144a5805830c30d280128.r2.dev/tenants/951e96f6-bd77-4a57-8f4f-7cdd32040b0d/orig-bg-174326598.webp"
            alt="Industry News & Guides"
            className="h-full w-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/55 to-black/35" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
          <p className="text-xs font-bold tracking-widest text-red-400 uppercase">
            Industry Insights
          </p>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
            News &amp; Sourcing Guides
          </h1>
          <p className="mt-4 max-w-2xl text-sm text-stone-300 sm:text-base">
            Updates from our Changzhou factory along with practical guides on steel-wood furniture engineering, flat-pack export packaging, and ergonomic workspace design.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
        {articles.length === 0 ? (
          <div className="rounded-2xl border border-stone-200 bg-white p-12 text-center">
            <p className="text-base font-semibold text-stone-900">No published articles yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <article
                key={article.id}
                className="flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white transition-shadow hover:shadow-md"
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
                  <time className="text-xs text-stone-500">
                    {(article.published_at || article.created_at || '').slice(0, 10)}
                  </time>
                  <h2 className="mt-2 line-clamp-2 font-display text-lg font-bold text-stone-900">
                    <Link href={`/news/${article.slug}`} className="hover:text-[#8B2626]">
                      {article.title}
                    </Link>
                  </h2>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-stone-600">
                    {article.summary}
                  </p>
                  <Link
                    href={`/news/${article.slug}`}
                    className="mt-auto pt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#8B2626] uppercase"
                  >
                    Read More <ArrowRight className="h-3.5 w-3.5" />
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
