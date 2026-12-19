import { GlassPanel, SectionHeading } from './GlassPanel'
import { Reveal } from './Reveal'

const takeaways = [
  {
    title: 'Technology Evolves',
    body: 'No-code tools and AI are changing how applications are developed. However, creativity, human judgment, verification, and continuous learning remain important.',
  },
  {
    title: 'Reliability Matters',
    body: 'The PLDT visit showed how data center infrastructure depends on organization, redundancy, environmental control, safety, and careful planning.',
  },
  {
    title: 'Continuous Learning',
    body: 'Both visits demonstrated that the IT industry requires adaptability, collaboration, and a willingness to keep learning as technology changes.',
  },
]

export function Takeaways() {
  return (
    <section id="takeaways" className="gallery-wall wall-neutral relative overflow-hidden px-6 pb-40 pt-28 md:pb-48 md:pt-36">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_40%_at_50%_0%,rgba(255,255,255,0.06),transparent_70%)]"
      />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-16">
        <Reveal>
          <SectionHeading eyebrow="Room IV · The Reflection Room" title="What I Learned" align="center" />
          <p className="mx-auto mt-5 max-w-xl text-center text-lg leading-relaxed text-muted-foreground">
            Reflections from two different sides of the IT industry.
          </p>
        </Reveal>
        <ol className="grid gap-6 md:grid-cols-3">
          {takeaways.map((t, i) => (
            <Reveal as="li" key={t.title} delay={i * 0.12}>
              <GlassPanel className="flex h-full flex-col gap-6 p-8 transition-colors duration-500 hover:border-brass/60">
                <span className="relative z-10 font-serif text-5xl italic text-brass/80">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="relative z-10 font-serif text-2xl text-foreground">{t.title}</h3>
                <p className="relative z-10 leading-relaxed text-muted-foreground">{t.body}</p>
              </GlassPanel>
            </Reveal>
          ))}
        </ol>
        <Reveal>
          <blockquote className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-balance text-center font-serif text-2xl italic leading-relaxed text-foreground md:text-3xl"><span aria-hidden className="brass-rule w-24 bg-gradient-to-r from-transparent via-brass/70 to-transparent" />
            {'"The journey helped me see two important sides of the IT industry: creating software and maintaining the infrastructure that supports technology."'}
            <span aria-hidden className="brass-rule w-24 bg-gradient-to-r from-transparent via-brass/70 to-transparent" />
          </blockquote>
        </Reveal>
      </div>
    </section>
  )
}
