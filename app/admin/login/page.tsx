export const dynamic = 'force-dynamic'

type Props = {
  searchParams: Promise<{ error?: string; reason?: string }>
}

export default async function AdminLoginPage({ searchParams }: Props) {
  const params = await searchParams
  const error = typeof params.error === 'string' && params.error.trim() ? params.error.trim() : null
  const reasonMsg = params.reason === 'unauthorized' ? 'Please sign in to access the portal.' : null

  return (
    <section className="bg-[#0d131f] py-16 md:py-24">
      <div className="mx-auto max-w-md px-4">
        <div className="rounded-md border border-white/10 bg-[#0d131f]/90 p-8">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">Portal Access</p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">LinkedLED Management Center</h1>
          <p className="mt-1 text-sm text-muted-foreground">Sign in to manage catalog specifications, site content, and inquiries.</p>

          <form action="/api/auth/login" method="post" className="mt-6 space-y-4">
            {reasonMsg ? (
              <p role="status" className="rounded-md border border-amber-200 bg-[#0d131f] px-3 py-2 text-sm text-amber-800">
                {reasonMsg}
              </p>
            ) : null}
            {error ? (
              <p role="alert" className="rounded-md border border-destructive/30 bg-[#0d131f] px-3 py-2 text-sm text-destructive">
                {error}
              </p>
            ) : null}

            <div className="space-y-1.5">
              <label htmlFor="admin-email" className="block text-sm font-medium text-foreground">
                Email
              </label>
              <input
                id="admin-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="h-10 w-full rounded-md border border-white/15 bg-[#070c14] px-3 text-sm text-foreground focus:border-primary focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="admin-password" className="block text-sm font-medium text-foreground">
                Password
              </label>
              <input
                id="admin-password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                className="h-10 w-full rounded-md border border-white/15 bg-[#070c14] px-3 text-sm text-foreground focus:border-primary focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="h-10 w-full rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Sign In
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
