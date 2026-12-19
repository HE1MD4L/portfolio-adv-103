import { cn } from '@/lib/utils'

/** Museum plaque panel (kept under the GlassPanel name so existing imports keep working). */
export function GlassPanel({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn('plaque', className)}>{children}</div>
}

/** Room signage: "Room II · Morning" becomes a numbered sign with a brass rule. */
export function SectionHeading({
  eyebrow,
  title,
  meta,
  align = 'left',
}: {
  eyebrow: string
  title: string
  meta?: string
  align?: 'left' | 'center'
}) {
  const [room, subtitle] = eyebrow.split(' · ')
  return (
    <header className={cn('flex flex-col gap-5', align === 'center' && 'items-center text-center')}>
      <div className={cn('flex items-center gap-4', align === 'center' && 'justify-center')}>
        <span className="rounded-[2px] border border-brass/50 px-3 py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.35em] text-brass">
          {room}
        </span>
        {subtitle && <span className="font-sans text-xs uppercase tracking-[0.3em] text-muted-foreground">{subtitle}</span>}
      </div>
      <h2 className="text-balance font-serif text-5xl leading-none text-foreground md:text-7xl">{title}</h2>
      <div className={cn('brass-rule w-24', align === 'center' && 'mx-auto bg-gradient-to-r from-transparent via-brass/70 to-transparent')} />
      {meta && <p className="font-sans text-sm uppercase tracking-[0.25em] text-muted-foreground">{meta}</p>}
    </header>
  )
}

export function Reflection({ title, paragraphs }: { title: string; paragraphs: string[] }) {
  return (
    <GlassPanel className="p-8 md:p-14">
      <div className="relative z-10 mx-auto flex max-w-3xl flex-col gap-6">
        <p className="eyebrow">Wall text · Reflection</p>
        <h3 className="font-serif text-3xl text-foreground md:text-4xl">{title}</h3>
        <div className="brass-rule w-16" />
        <div className="flex flex-col gap-5">
          {paragraphs.map((p, i) => (
            <p
              key={p.slice(0, 24)}
              className={cn(
                'text-pretty text-base leading-[1.85] text-muted-foreground md:text-lg',
                i === 0 &&
                  'first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-6xl first-letter:leading-[0.85] first-letter:text-brass',
              )}
            >
              {p}
            </p>
          ))}
        </div>
      </div>
    </GlassPanel>
  )
}
