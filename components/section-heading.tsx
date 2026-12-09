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
    <div className="max-w-3xl">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">{eyebrow}</p>
      <h2 className="mt-2.5 text-balance text-3xl font-semibold leading-tight tracking-tight text-foreground md:text-4xl">
        {title}
      </h2>
      {intro ? (
        <p className="mt-3 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground">{intro}</p>
      ) : null}
    </div>
  )
}
