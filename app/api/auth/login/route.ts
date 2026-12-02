import crypto from 'node:crypto'
import { NextResponse, type NextRequest } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import bcrypt from 'bcryptjs'
import { SESSION_COOKIE, SESSION_DAYS, TENANT_COOKIE } from '@/lib/admin-session'

export const runtime = 'nodejs'

function getPublicOrigin(request: NextRequest): string {
  const fwdHost = request.headers.get('x-forwarded-host')?.split(',')[0]?.trim()
  const host = fwdHost || request.headers.get('host')?.trim()
  const proto = request.headers.get('x-forwarded-proto')?.split(',')[0]?.trim() || 'https'
  if (host) return `${proto}://${host}`
  return new URL(request.url).origin
}

function redirectError(origin: string, message: string) {
  const target = new URL('/admin/login', origin)
  target.searchParams.set('error', message)
  return NextResponse.redirect(target, 303)
}

export async function POST(request: NextRequest) {
  const origin = getPublicOrigin(request)
  let email = ''
  let password = ''

  try {
    const ct = request.headers.get('content-type') || ''
    if (ct.includes('application/json')) {
      const json = (await request.json()) as { email?: unknown; password?: unknown }
      email = String(json.email ?? '').trim()
      password = String(json.password ?? '')
    } else {
      const formData = await request.formData()
      email = String(formData.get('email') ?? '').trim()
      password = String(formData.get('password') ?? '')
    }
  } catch {
    return redirectError(origin, 'Invalid login payload. Please retry.')
  }

  if (!email || !password) {
    return redirectError(origin, 'Please enter your email and password.')
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim()
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()
  const expectedTenantId = process.env.NEXT_PUBLIC_TENANT_ID?.trim()
  if (!supabaseUrl || !serviceKey || !expectedTenantId) {
    return redirectError(origin, 'Portal configuration incomplete.')
  }

  const db = createClient(supabaseUrl, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  })

  const { data: user, error: userErr } = await db
    .from('admin_users')
    .select('id, email, password_hash, is_active, tenant_id')
    .eq('email', email.toLowerCase())
    .single()

  if (userErr || !user || !user.is_active) {
    return redirectError(origin, 'Invalid email or password.')
  }

  if (user.tenant_id !== expectedTenantId) {
    return redirectError(origin, 'This account is not authorized for this portal.')
  }

  const ok = await bcrypt.compare(password, user.password_hash)
  if (!ok) {
    return redirectError(origin, 'Invalid email or password.')
  }

  const token = crypto.randomUUID()
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000)
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || request.headers.get('x-real-ip') || ''
  const ua = request.headers.get('user-agent') || ''

  const { error: sessErr } = await db.from('admin_user_sessions').insert({
    admin_user_id: user.id,
    token,
    expires_at: expiresAt.toISOString(),
    ip,
    user_agent: ua,
  })
  if (sessErr) {
    return redirectError(origin, 'Unable to initialize session. Please retry.')
  }

  await db
    .from('admin_users')
    .update({ last_login_at: new Date().toISOString() })
    .eq('id', user.id)

  const response = NextResponse.redirect(new URL('/admin', origin), 303)
  const secure = process.env.NODE_ENV === 'production'
  response.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure,
    sameSite: 'lax',
    expires: expiresAt,
    path: '/',
  })
  response.cookies.set(TENANT_COOKIE, expectedTenantId, {
    httpOnly: true,
    secure,
    sameSite: 'lax',
    expires: expiresAt,
    path: '/',
  })
  return response
}
