export const dynamic = 'force-dynamic'

type Props = {
  searchParams: Promise<{ error?: string; reason?: string }>
}

export default async function AdminLoginPage({ searchParams }: Props) {
  const params = await searchParams
  const error = typeof params.error === 'string' && params.error.trim() ? params.error.trim() : null
  const reasonMsg = params.reason === 'unauthorized' ? 'Please sign in to access the portal.' : null

  return (
    <section className="min-h-[calc(100vh-18rem)] bg-[#f8fafc] py-16 md:py-24">
      <div className="mx-auto max-w-md px-4">
        <div className="rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-primary">Portal Access</p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">LinkedLED Management Center</h1>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
            Sign in to manage catalog specifications, site content, and inquiries.
          </p>

          <form action="/api/auth/login" method="post" className="mt-6 space-y-4">
            {reasonMsg ? (
              <p role="status" className="rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-800">
                {reasonMsg}
              </p>
            ) : null}
            {error ? (
              <p role="alert" className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                {error}
              </p>
            ) : null}

            <div className="space-y-1.5">
              <label htmlFor="admin-email" className="block text-sm font-medium text-slate-700">
                Email
              </label>
              <input
                id="admin-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="info@linkedled.com"
                required
                className="h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="admin-password" className="block text-sm font-medium text-slate-700">
                Password
              </label>
              <input
                id="admin-password"
                name="password"
                type="password"
                autoComplete="current-password"
                placeholder="Enter your password"
                required
                className="h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <button
              type="submit"
              className="h-10 w-full cursor-pointer rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-xs transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              Sign In
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
