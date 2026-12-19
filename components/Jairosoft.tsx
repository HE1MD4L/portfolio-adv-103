'use client'

import { ArrowUpRight } from 'lucide-react'
import { jairosoftPhotos, jairosoftSpeakers } from '@/data/photos'
import { DocumentExhibit, Exhibit } from './ExhibitionGallery'
import { Reflection, SectionHeading } from './GlassPanel'
import { JairosoftSpeakers } from './JairosoftSpeakers'
import { useLightbox } from './Lightbox'
import { Reveal } from './Reveal'

const { building, bubble, example, group, notes } = jairosoftPhotos

/** Recommended viewing order — the lightbox cycles through the room in this sequence. */
const room = [building, bubble, example, ...jairosoftSpeakers, group, notes]
const indexOf = (id: string) => room.findIndex((p) => p.id === id)

const reflection = [
  'The visit to Jairosoft helped me understand how software development is changing with the use of no-code tools and AI. I learned that tools like Bubble make app development more accessible through drag-and-drop features and minimal coding. However, what stood out to me most was that the real shift is not simply about building applications faster, but about adopting actual industry practices. Unlike school projects that are often completed individually and tested at the end, industry work focuses on real customer value, collaboration, agile teams, iterative releases, and building quality into the process from the beginning.',
  'I also realized that AI should be treated as a teammate rather than a replacement for developers. It can help with planning, writing PRDs, and building applications, but human judgment, verification, and testing remain important. My biggest takeaway was that success in the IT industry requires collaboration and a growth mindset. Technology constantly changes, so the ability to keep learning is what truly lasts.',
]

function Timeline() {
  const open = useLightbox()
  const items = [
    { title: 'A presentation on Bubble.', action: () => open(room, indexOf(bubble.id)), hint: 'View photo' },
    { title: 'A walkthrough of an example website.', action: () => open(room, indexOf(example.id)), hint: 'View photo' },
    {
      title: 'Talks from the Jairosoft speakers.',
      action: () => document.getElementById('jairosoft-speakers')?.scrollIntoView({ behavior: 'smooth' }),
      hint: 'See gallery',
    },
  ]
  return (
    <ol className="relative flex flex-col gap-2 border-l border-brass/40 pl-6">
      {items.map((item, i) => (
        <Reveal as="li" key={item.title} delay={0.1 * i} className="relative">
          <span aria-hidden className="absolute -left-[29px] top-5 size-2.5 rounded-full bg-brass ring-4 ring-[#1a1613]" />
          <button
            type="button"
            onClick={item.action}
            className="group flex w-full items-center justify-between gap-4 rounded-xl px-4 py-3 text-left transition-colors hover:bg-brass/[0.07] focus-visible:outline-2 focus-visible:outline-brass"
          >
            <span className="flex flex-col gap-0.5">
              <span className="font-sans text-[11px] uppercase tracking-[0.25em] text-muted-foreground">Part {i + 1}</span>
              <span className="font-serif text-lg text-foreground">{item.title}</span>
            </span>
            <span className="flex shrink-0 items-center gap-1 font-sans text-xs text-brass opacity-70 transition-opacity group-hover:opacity-100">
              {item.hint}
              <ArrowUpRight className="size-3.5" aria-hidden />
            </span>
          </button>
        </Reveal>
      ))}
    </ol>
  )
}

export function Jairosoft() {
  return (
    <section id="jairosoft" className="gallery-wall wall-warm relative overflow-hidden px-6 pb-40 pt-28 md:pb-48 md:pt-36">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_45%_35%_at_80%_8%,rgba(255,224,160,0.09),transparent_70%),radial-gradient(ellipse_50%_40%_at_10%_45%,rgba(139,92,246,0.06),transparent_70%)]"
      />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-24 md:gap-32">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <Exhibit photo={building} group={room} index={0} sizes="(min-width: 1024px) 45vw, 100vw" label="Featured" priority />
          <div className="flex flex-col justify-center gap-10">
            <Reveal>
              <SectionHeading eyebrow="Room II · Morning" title="Jairosoft" meta="November 25, 2026" />
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
                Jairosoft is a company that leans heavily on vibecoding and uses AI assistants in its everyday work. The team can code on
                their own, but AI is a big part of how they work and who they are. Our visit showed how that approach plays out in real
                projects.
              </p>
            </Reveal>
            <div className="flex flex-col gap-4">
              <p className="eyebrow">Activities</p>
              <Timeline />
            </div>
          </div>
        </div>

        <div className="grid items-end gap-8 md:grid-cols-[0.8fr_1.2fr]">
          <Exhibit photo={bubble} group={room} index={1} sizes="(min-width: 768px) 40vw, 100vw" label="01" />
          <Exhibit photo={example} group={room} index={2} sizes="(min-width: 768px) 60vw, 100vw" label="02" delay={0.1} />
        </div>

        <div id="jairosoft-speakers" className="scroll-mt-24">
          <JairosoftSpeakers group={room} startIndex={3} />
        </div>

        <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
          <Exhibit photo={group} group={room} index={indexOf(group.id)} sizes="(min-width: 768px) 50vw, 100vw" label="03" />
          <DocumentExhibit photo={notes} group={room} index={indexOf(notes.id)} label="Record · 11-25-2026" className="md:max-w-md md:justify-self-center" />
        </div>

        <Reveal>
          <Reflection title="What Jairosoft taught me" paragraphs={reflection} />
        </Reveal>
      </div>
    </section>
  )
}
