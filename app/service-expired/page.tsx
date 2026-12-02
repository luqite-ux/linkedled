import type { Metadata } from 'next'
import { ServiceExpiredPage } from '@/components/service-expired-page'

export const metadata: Metadata = {
  title: 'Service Suspended',
  robots: { index: false, follow: false },
}

export default function ServiceExpiredRoutePage() {
  return <ServiceExpiredPage />
}
