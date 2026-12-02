declare global {
  interface Window {
    gtag?: (command: 'event', eventName: string, params?: Record<string, string | number | boolean>) => void
    dataLayer?: Array<Record<string, unknown>>
  }
}

export interface AnalyticsConfig {
  locales?: string[]
  thankYouSegment?: string
}

const DEFAULT_LOCALES = ['en', 'ru', 'ar', 'fr', 'es', 'th', 'vi', 'id', 'zh']

export function detectLocaleFromPath(pathname: string, locales: string[] = DEFAULT_LOCALES): string {
  const nonEn = locales.filter((l) => l !== 'en')
  if (!nonEn.length) return 'en'
  const re = new RegExp(`^/(${nonEn.join('|')})(?:/|$)`)
  const match = re.exec(pathname)
  return match?.[1] || 'en'
}

export function trackConversionEvent(
  eventName: 'generate_lead' | 'thank_you_view' | 'whatsapp_click' | 'email_click' | 'language_switch' | 'file_download',
  params: Record<string, string | number | boolean> = {},
): void {
  if (typeof window === 'undefined') return
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params)
  } else if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: eventName, ...params })
  }
}

export function initStandardConversionTracking(config: AnalyticsConfig = {}): () => void {
  if (typeof window === 'undefined') return () => {}
  const locales = config.locales ?? DEFAULT_LOCALES
  const thankYouSegment = config.thankYouSegment ?? 'thank-you'
  const locale = detectLocaleFromPath(window.location.pathname, locales)

  const nonEnPattern = locales.filter((l) => l !== 'en').map((l) => `${l}/`).join('|')
  const thankYouRe = new RegExp(`^/(?:${nonEnPattern})?${thankYouSegment}/?$`)
  if (thankYouRe.test(window.location.pathname)) {
    trackConversionEvent('thank_you_view', { locale })
  }

  const onClick = (event: MouseEvent) => {
    const target = event.target instanceof Element ? event.target.closest('a[href]') : null
    if (!target) return
    const href = target.getAttribute('href') || ''
    if (!href) return

    if (/^https?:\/\/(wa\.me|api\.whatsapp\.com)\//i.test(href)) {
      trackConversionEvent('whatsapp_click', { locale, channel: 'whatsapp' })
      return
    }
    if (href.toLowerCase().startsWith('mailto:')) {
      trackConversionEvent('email_click', { locale, page_path: window.location.pathname })
      return
    }
    const hreflang = target.getAttribute('hreflang')
    if (hreflang && locales.includes(hreflang)) {
      trackConversionEvent('language_switch', { from_locale: locale, target_locale: hreflang })
      return
    }
    if (/\.(pdf|dwg|dxf|step|stp|zip|xlsx?)(\?.*)?$/i.test(href) || target.hasAttribute('download')) {
      const fileName = href.split('?')[0].split('/').pop() || 'document'
      trackConversionEvent('file_download', { locale, file_name: fileName })
    }
  }

  document.addEventListener('click', onClick, true)
  return () => document.removeEventListener('click', onClick, true)
}
