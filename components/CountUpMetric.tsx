'use client'

import CountUp from '@/components/vendor/count-up/source/CountUp/CountUp'

export interface CountUpMetricProps {
  to: number
  from?: number
  separator?: string
  prefix?: string
  suffix?: string
  duration?: number
  className?: string
}

export function CountUpMetric({
  to,
  from,
  separator = ',',
  prefix = '',
  suffix = '',
  duration = 1.4,
  className = '',
}: CountUpMetricProps) {
  const safeFrom = typeof from === 'number' ? from : Math.max(0, Math.round(to * 0.65))
  return (
    <CountUp
      from={safeFrom}
      to={to}
      direction="up"
      separator={separator}
      prefix={prefix}
      suffix={suffix}
      duration={duration}
      easing="easeOut"
      mode="count"
      trigger="view"
      className={className}
    />
  )
}
