import { NextRequest, NextResponse } from 'next/server'
import { PREVIEW_COOKIE, protectPreviewResponse } from './lib/site-content/preview-protection'
import { isServiceGuardExcludedPath, isWebsiteServiceAvailable } from './lib/service-status'
import { SESSION_COOKIE, TENANT_COOKIE } from './lib/admin-session'

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const hasPreviewCookie = request.cookies.has(PREVIEW_COOKIE)

  const isAdminAuthRoute =
    pathname === '/admin/login' ||
    pathname.startsWith('/admin/login/') ||
    pathname === '/admin/logout' ||
    pathname.startsWith('/admin/logout/')

  if (!isAdminAuthRoute && (pathname === '/admin' || pathname.startsWith('/admin/'))) {
    const hasSession = Boolean(request.cookies.get(SESSION_COOKIE)?.value)
    const hasTenant = Boolean(request.cookies.get(TENANT_COOKIE)?.value)
    if (!hasSession || !hasTenant) {
      const loginUrl = request.nextUrl.clone()
      loginUrl.pathname = '/admin/login'
      loginUrl.searchParams.set('reason', 'unauthorized')
      return NextResponse.redirect(loginUrl)
    }
  }

  if (!isServiceGuardExcludedPath(pathname) && !(await isWebsiteServiceAvailable())) {
    const rewrite = NextResponse.rewrite(new URL('/service-expired', request.url))
    protectPreviewResponse(rewrite.headers, hasPreviewCookie)
    return rewrite
  }

  const response = NextResponse.next()
  protectPreviewResponse(response.headers, hasPreviewCookie)
  return response
}

export const config = {
  matcher: ['/((?!_next/static|_next/image).*)'],
}
