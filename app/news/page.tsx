import type { Metadata } from 'next'
import Link from 'next/link'
import { getArticles } from '@/lib/site-data'
import { COMPANY_NAME, SITE_URL } from '@/lib/supabase'
import { InnerPageBanner } from '@/components/InnerPageBanner'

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
      <InnerPageBanner title="NEWS" breadcrumbLabel="NEWS" />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {articles.length === 0 ? (
          <div className="rounded-xl border border-stone-200 bg-stone-50 p-12 text-center">
            <p className="text-base font-semibold text-stone-900">No published articles yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <article
                key={article.id}
                className="group flex min-h-[220px] h-full flex-col justify-between rounded border border-stone-200 bg-white p-6 transition-all hover:border-[#8B2626]/40 hover:shadow-md"
              >
                <div className="flex flex-1 items-center">
                  <h2 className="line-clamp-3 font-display text-base font-bold leading-snug text-stone-900 group-hover:text-[#8B2626] transition-colors">
                    <Link href={`/news/${article.slug}`}>{article.title}</Link>
                  </h2>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-stone-100 pt-4">
                  <Link
                    href={`/news/${article.slug}`}
                    className="inline-flex items-center text-xs font-semibold text-stone-500 group-hover:text-[#8B2626] hover:underline"
                  >
                    more &gt;
                  </Link>
                  <time className="text-xs text-stone-400">
                    {(article.published_at || article.created_at || '').slice(0, 10)}
                  </time>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
