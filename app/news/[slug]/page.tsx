import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound, permanentRedirect } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { getArticleBySlug, getPublishedArticles } from '@/lib/data-backend'
import { adapterConfig, hasAdapterConfig, isPreviewSession } from '@/lib/site-content/site-content'
import { loadEntryRedirect } from '@/lib/site-content/transport'

export const revalidate = 600

export async function generateStaticParams() {
  const articles = await getPublishedArticles('en')
  return articles.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const [article, preview] = await Promise.all([getArticleBySlug(slug, 'en'), isPreviewSession()])
  if (!article) return { title: 'News Article Not Found' }
  return {
    title: article.seoTitle || article.title,
    description: (article.seoDescription || article.excerpt || '').slice(0, 155),
    alternates: { canonical: `/news/${article.slug}` },
    robots: preview
      ? { index: false, follow: false }
      : { index: true, follow: true, 'max-image-preview': 'large' },
  }
}

export default async function NewsDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const article = await getArticleBySlug(slug, 'en')

  if (!article) {
    if (hasAdapterConfig()) {
      try {
        const redirectSlug = await loadEntryRedirect(adapterConfig(), 'article', slug)
        if (redirectSlug && redirectSlug !== slug) {
          permanentRedirect(`/news/${redirectSlug}`)
        }
      } catch {
        // Ignore transient failure
      }
    }
    notFound()
  }

  return (
    <article className="bg-[#0d131f] py-14 md:py-20">
      <div className="mx-auto max-w-3xl px-4 md:px-8">
        <Link href="/news" className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
          <ArrowLeft className="size-4" />
          Back to News
        </Link>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground md:text-4xl">{article.title}</h1>
        {article.publishedAt ? (
          <p className="mt-2 font-mono text-xs text-muted-foreground">
            Published {new Date(article.publishedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        ) : null}
        {article.featuredImage ? (
          <div className="mt-8 aspect-[16/10] w-full overflow-hidden rounded-lg border border-white/10 bg-[#0d131f]/90">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={article.featuredImage} alt={article.title} className="h-full w-full object-cover" />
          </div>
        ) : null}
        <div
          className="prose prose-neutral mt-8 max-w-none text-base leading-relaxed text-foreground"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />
      </div>
    </article>
  )
}
