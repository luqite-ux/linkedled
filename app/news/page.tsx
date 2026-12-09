import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { getPublishedArticles } from '@/lib/data-backend'
import { getSiteContent, siteContentMetadata } from '@/lib/site-content/site-content'

export const revalidate = 600

export async function generateMetadata(): Promise<Metadata> {
  const custom = await siteContentMetadata('/news', 'en')
  return {
    title: custom.title || 'News',
    description: custom.description || 'Engineering announcements, product bulletins, and manufacturing news from KunShan LinkedLED Optoelectronics.',
    alternates: { canonical: '/news' },
    ...(custom.robots ? { robots: custom.robots } : {}),
  }
}

export default async function NewsPage() {
  const [articles, snapshot] = await Promise.all([getPublishedArticles('en'), getSiteContent('en')])

  return (
    <div data-hq-content-version={snapshot?.version ?? undefined} className="bg-slate-50 py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">Official Bulletins</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">News</h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Technical notices, factory capacity updates, and optoelectronic engineering documentation from KunShan LinkedLED Optoelectronics Co.,Ltd.
          </p>
        </div>

        {articles.length === 0 ? (
          <div className="mt-10 rounded-xl border border-slate-200 bg-white p-10 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">No Published News Bulletins Yet</h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600">
              Articles and technical updates published through the LinkedLED Content Management Center will appear here automatically. In the meantime, explore our complete catalog or factory overview.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-md bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700"
              >
                Explore Products
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 shadow-sm hover:border-emerald-600 hover:text-emerald-700"
              >
                Factory &amp; Certifications
              </Link>
            </div>
          </div>
        ) : (
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <li key={article.id} className="h-full">
                <article className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                  {article.featuredImage ? (
                    <Link href={`/news/${article.slug}`} className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={article.featuredImage} alt={article.title} className="block h-full w-full object-cover" />
                    </Link>
                  ) : null}
                  <div className="flex flex-1 flex-col p-5">
                    {article.publishedAt ? (
                      <time dateTime={article.publishedAt} className="font-mono text-[11px] font-semibold text-emerald-700">
                        {new Date(article.publishedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                      </time>
                    ) : null}
                    <h2 className="mt-2 line-clamp-2 text-lg font-semibold leading-snug text-slate-900">
                      <Link href={`/news/${article.slug}`} className="hover:text-emerald-700">
                        {article.title}
                      </Link>
                    </h2>
                    <p className="mt-2 flex-1 line-clamp-3 text-sm leading-relaxed text-slate-600">{article.excerpt}</p>
                    <Link
                      href={`/news/${article.slug}`}
                      className="mt-auto inline-flex items-center gap-1.5 pt-4 text-xs font-semibold text-emerald-700 hover:underline"
                    >
                      Read News
                      <ArrowRight className="size-3.5" />
                    </Link>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
