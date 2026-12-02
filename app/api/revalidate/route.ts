import { revalidatePath, revalidateTag } from 'next/cache'
import { timingSafeEqual } from 'node:crypto'

export const dynamic = 'force-dynamic'

function isAuthorized(request: Request): boolean {
  const expected = process.env.REVALIDATE_SECRET?.trim()
  if (!expected) return false
  const headerToken = request.headers.get('x-revalidate-secret')?.trim()
  const auth = request.headers.get('authorization')?.trim()
  const bearer = auth?.startsWith('Bearer ') ? auth.slice(7).trim() : undefined
  const provided = headerToken || bearer
  if (!provided || provided.length !== expected.length) return false
  return timingSafeEqual(Buffer.from(provided, 'utf8'), Buffer.from(expected, 'utf8'))
}

export async function POST(request: Request) {
  if (!isAuthorized(request)) {
    return Response.json({ ok: false, error: 'Unauthorized' }, { status: 401 })
  }

  let body: { tags?: unknown; paths?: unknown } = {}
  try {
    body = (await request.json()) as { tags?: unknown; paths?: unknown }
  } catch {
    body = {}
  }

  const tags =
    Array.isArray(body.tags) && body.tags.length > 0
      ? body.tags.filter((t): t is string => typeof t === 'string' && t.trim().length > 0)
      : ['site-content', 'products', 'categories', 'articles']

  for (const tag of tags) {
    revalidateTag(tag, 'default')
  }

  const paths = Array.isArray(body.paths) ? body.paths.filter((p): p is string => typeof p === 'string' && p.startsWith('/')) : []
  for (const p of paths) {
    revalidatePath(p)
  }
  revalidatePath('/', 'layout')

  return Response.json({ ok: true, revalidated: { tags, paths } }, { headers: { 'Cache-Control': 'no-store' } })
}
