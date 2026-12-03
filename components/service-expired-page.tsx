import Link from 'next/link'

export function ServiceExpiredPage() {
  return (
    <section className="flex min-h-[65vh] items-center justify-center bg-[#0d131f] px-4 py-20">
      <div className="max-w-lg rounded-md border border-white/10 bg-[#0d131f]/90 p-8 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Service Notice</p>
        <h1 className="mt-3 text-2xl font-semibold text-foreground md:text-3xl">Website Service Temporarily Suspended</h1>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          Public access for this storefront is currently paused pending hosting and service renewal. Administrators may still sign in through the management portal.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/admin"
            className="rounded-md border border-white/10 bg-[#0d131f]/90 px-5 py-2.5 text-sm font-medium text-foreground hover:border-primary"
          >
            Administrator Portal
          </Link>
          <a
            href="mailto:andy_shen@linked-led.com"
            className="rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
          >
            Contact Support
          </a>
        </div>
      </div>
    </section>
  )
}
