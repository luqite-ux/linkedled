export function SectionHeading({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string
  title: string
  intro?: string
}) {
  return (
    <div className="grid gap-6 md:grid-cols-12">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary md:col-span-3">{eyebrow}</p>
      <div className="md:col-span-9">
        <h2 className="text-balance text-3xl font-semibold leading-tight tracking-tight text-foreground md:text-4xl">
          {title}
        </h2>
        {intro ? (
          <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground">{intro}</p>
        ) : null}
      </div>
    </div>
  )
}
