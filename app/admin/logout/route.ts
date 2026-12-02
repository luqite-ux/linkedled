import { NextResponse, type NextRequest } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { SESSION_COOKIE, TENANT_COOKIE } from '@/lib/admin-session'

export const runtime = 'nodejs'

export async function GET(request: NextRequest) {
  return handleLogout(request)
}

export async function POST(request: NextRequest) {
  return handleLogout(request)
}

async function handleLogout(request: NextRequest) {
  const token = request.cookies.get(SESSION_COOKIE)?.value
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim()
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()

  if (token && supabaseUrl && serviceKey) {
    try {
      const db = createClient(supabaseUrl, serviceKey, {
        auth: { persistSession: false, autoRefreshToken: false },
      })
      await db.from('admin_user_sessions').delete().eq('token', token)
    } catch {
      // Ignore transient cleanup failure on logout
    }
  }

  const fwdHost = request.headers.get('x-forwarded-host')?.split(',')[0]?.trim() || request.headers.get('host')?.trim()
  const proto = request.headers.get('x-forwarded-proto')?.split(',')[0]?.trim() || 'https'
  const origin = fwdHost ? `${proto}://${fwdHost}` : new URL(request.url).origin

  const response = NextResponse.redirect(new URL('/admin/login', origin), 303)
  response.cookies.delete(SESSION_COOKIE)
  response.cookies.delete(TENANT_COOKIE)
  return response
}
