export const SERVICE_GUARD_VERSION = '1'

const EXCLUDED_PREFIXES = ['/admin', '/api', '/_next', '/favicon.ico', '/service-expired']
const STATIC_EXTENSION_RE = /\.[a-z0-9]+$/i

export function isServiceGuardExcludedPath(pathname: string): boolean {
  if (!pathname) return false
  if (EXCLUDED_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`) || pathname.startsWith(prefix))) {
    return true
  }
  return STATIC_EXTENSION_RE.test(pathname)
}

export async function isWebsiteServiceAvailable(): Promise<boolean> {
  const tenantId = process.env.NEXT_PUBLIC_TENANT_ID?.trim()
  const adminUrl = (process.env.NEXT_PUBLIC_ADMIN_URL || 'https://admin.globle-trade.com').trim().replace(/\/$/, '')
  if (!tenantId || !adminUrl) return true

  try {
    const response = await fetch(`${adminUrl}/api/public/service-status/${encodeURIComponent(tenantId)}`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(1500),
    })
    if (!response.ok) return true
    const payload = (await response.json()) as {
      version?: unknown
      available?: unknown
      status?: unknown
    }
    if (payload && payload.version === 1 && payload.available === false && payload.status === 'expired') {
      return false
    }
    return true
  } catch {
    return true
  }
}
