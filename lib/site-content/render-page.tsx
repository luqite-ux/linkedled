import React from 'react'
import type { SiteSnapshot } from './transport'

export type SiteModuleProps = {
  values: Record<string, unknown>
  locale: string
  styles?: NonNullable<SiteSnapshot['pages'][number]['modules'][number]['styles']>
}

export function RenderSitePage({
  snapshot,
  path,
  registry,
}: {
  snapshot: SiteSnapshot
  path: string
  registry: Record<string, React.ComponentType<SiteModuleProps>>
}) {
  const page = snapshot.pages.find((p) => p.path === path)
  if (!page) throw new Error('Page not declared by site content')
  for (const module of page.modules) {
    if (!registry[module.type]) throw new Error(`Unregistered site component: ${module.type}`)
  }
  return (
    <div data-hq-content-version={snapshot.version}>
      {page.modules.map((module) => {
        const Component = registry[module.type]
        return <Component key={module.key} values={module.values} styles={module.styles} locale={snapshot.locale} />
      })}
    </div>
  )
}
