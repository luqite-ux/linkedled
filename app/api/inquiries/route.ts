import { createClient } from '@supabase/supabase-js'
import { createSupabaseCaptchaContextFromEnv, verifyCaptchaSubmission, type CaptchaChallengeStore } from '@/lib/inquiry-captcha'

export const dynamic = 'force-dynamic'

const NO_STORE = { 'Cache-Control': 'no-store, max-age=0' }

type InquiryRow = {
  tenant_id: string
  name: string
  email: string
  company: string
  phone: string
  subject: string
  message: string
  status: string
}

type HandlerDependencies = {
  env?: Record<string, string | undefined>
  store?: CaptchaChallengeStore
  fetch?: typeof fetch
  now?: () => number
  insertInquiry?: (row: InquiryRow) => Promise<{ id?: string; error: { message: string } | null }>
}

function getSupabaseServer(env: Record<string, string | undefined>) {
  const url = env.NEXT_PUBLIC_SUPABASE_URL?.trim()
  const key = (env.SUPABASE_SERVICE_ROLE_KEY || env.NEXT_PUBLIC_SUPABASE_ANON_KEY)?.trim()
  if (!url || !key) return null
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } })
}

export function createInquiriesPostHandler(deps: HandlerDependencies = {}) {
  return async function POST(request: Request) {
    let body: Record<string, unknown>
    try {
      body = (await request.json()) as Record<string, unknown>
    } catch {
      return Response.json({ error: 'Invalid request payload.' }, { status: 400, headers: NO_STORE })
    }

    const name = typeof body.name === 'string' ? body.name.trim() : ''
    const email = typeof body.email === 'string' ? body.email.trim() : ''
    const company = typeof body.company === 'string' ? body.company.trim() : ''
    const phone = typeof body.phone === 'string' ? body.phone.trim() : ''
    const country = typeof body.country === 'string' ? body.country.trim() : ''
    const subject = typeof body.subject === 'string' ? body.subject.trim() : ''
    const messageInput = typeof body.message === 'string' ? body.message.trim() : ''
    const family = typeof body.family === 'string' ? body.family.trim() : ''
    const volume = typeof body.volume === 'string' ? body.volume.trim() : ''
    const sourcePage = typeof body.source_page === 'string' ? body.source_page.trim() : ''

    if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return Response.json({ error: 'Please provide your name and a valid work email address.' }, { status: 400, headers: NO_STORE })
    }

    const env = deps.env ?? process.env
    const secret = env.CAPTCHA_SECRET?.trim()
    const tenantId = env.NEXT_PUBLIC_TENANT_ID?.trim()
    const siteScope = env.CAPTCHA_SITE_SCOPE?.trim()
    if (!secret || !tenantId || !siteScope) {
      return Response.json({ error: 'Inquiry service is temporarily unavailable.' }, { status: 503, headers: NO_STORE })
    }

    const captchaScope = typeof body.captchaScope === 'string' ? body.captchaScope.trim() : ''
    const captchaToken = typeof body.captchaToken === 'string' ? body.captchaToken.trim() : ''
    const captchaAnswer = typeof body.captchaAnswer === 'string' ? body.captchaAnswer.trim() : ''

    const { store } = deps.store
      ? { store: deps.store }
      : createSupabaseCaptchaContextFromEnv(env, deps.fetch ?? fetch)

    const captcha = await verifyCaptchaSubmission({
      secret,
      store,
      tenantId,
      siteScope,
      scope: captchaScope,
      token: captchaToken,
      answer: captchaAnswer,
      now: deps.now?.(),
    })

    if (!captcha.ok) {
      return Response.json(
        { error: 'Verification code is invalid or expired. Please refresh and try again.', code: captcha.code },
        { status: 400, headers: NO_STORE },
      )
    }

    const messageParts = [
      family ? `Product Family / Config: ${family}` : '',
      volume ? `Estimated Volume: ${volume}` : '',
      country ? `Country / Region: ${country}` : '',
      sourcePage ? `Source Page: ${sourcePage}` : '',
      messageInput,
    ].filter(Boolean)

    const row: InquiryRow = {
      tenant_id: tenantId,
      name,
      email,
      company,
      phone,
      subject: subject || family || 'Website RFQ',
      message: messageParts.join('\n') || 'Website quotation request',
      status: 'pending',
    }

    let createdId: string | undefined
    if (deps.insertInquiry) {
      const inserted = await deps.insertInquiry(row)
      if (inserted.error) {
        return Response.json({ error: 'Unable to save inquiry. Please retry.' }, { status: 500, headers: NO_STORE })
      }
      createdId = inserted.id
    } else {
      const db = getSupabaseServer(env)
      if (!db) {
        return Response.json({ error: 'Database connection unavailable.' }, { status: 503, headers: NO_STORE })
      }
      const { data, error } = await db.from('inquiries').insert(row).select('id').single()
      if (error) {
        return Response.json({ error: 'Unable to save inquiry. Please retry.' }, { status: 500, headers: NO_STORE })
      }
      createdId = data?.id
    }

    if (createdId && !deps.insertInquiry) {
      const adminUrl = (env.NEXT_PUBLIC_ADMIN_URL || 'https://admin.globle-trade.com').trim().replace(/\/$/, '')
      try {
        await (deps.fetch ?? fetch)(`${adminUrl}/api/inquiries/notify`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ tenantId, inquiryId: createdId }),
          signal: AbortSignal.timeout(4000),
        })
      } catch {
        // Non-blocking notification failure never fails a stored inquiry
      }
    }

    return Response.json({ ok: true, id: createdId ?? null }, { status: 201, headers: NO_STORE })
  }
}

export const POST = createInquiriesPostHandler()
