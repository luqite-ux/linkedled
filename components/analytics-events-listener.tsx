'use client'

import { useEffect } from 'react'
import { initStandardConversionTracking } from '@/lib/analytics-events'

export function AnalyticsEventsListener() {
  useEffect(() => initStandardConversionTracking(), [])
  return null
}
