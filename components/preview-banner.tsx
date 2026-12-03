export function PreviewBanner({ active }: { active: boolean }) {
  if (!active) return null
  return (
    <div className="border-b border-amber-300 bg-[#0d131f] px-4 py-2.5 text-xs text-foreground md:px-8">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
        <p className="font-medium">
          <span className="mr-2 rounded border border-amber-400 px-1.5 py-0.5 font-mono text-[11px] uppercase text-amber-800">
            Draft Preview
          </span>
          You are viewing an unpublished content draft. Public caching and tracking are disabled.
        </p>
        <form action="/api/site-content/exit-preview" method="post">
          <button
            type="submit"
            className="rounded-md border border-white/15 bg-[#070c14] px-3 py-1.5 text-xs font-semibold text-foreground hover:border-primary hover:text-primary"
          >
            Exit Preview
          </button>
        </form>
      </div>
    </div>
  )
}
