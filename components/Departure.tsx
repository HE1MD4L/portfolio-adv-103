'use client'

import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { departurePhoto } from '@/data/photos'
import { Exhibit } from './ExhibitionGallery'
import { SectionHeading } from './GlassPanel'
import { Reveal } from './Reveal'

export function Departure() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-60, 60])

  return (
    <section id="departure" ref={ref} className="gallery-wall wall-warm relative overflow-hidden px-6 pb-40 pt-28 md:pb-48 md:pt-36">
      <motion.div
        aria-hidden
        style={{ y }}
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_45%_at_25%_30%,rgba(255,224,160,0.1),transparent_70%),radial-gradient(ellipse_40%_40%_at_85%_80%,rgba(139,92,246,0.06),transparent_70%)]"
      />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-14">
        <div className="grid gap-8 md:grid-cols-[1fr_1.2fr] md:items-end">
          <Reveal>
            <SectionHeading eyebrow="Room I · The Beginning" title="Departure" />
          </Reveal>
          <Reveal delay={0.15}>
            <p className="text-pretty border-l border-brass/50 pl-6 font-serif text-xl italic leading-relaxed text-foreground/90 md:text-2xl">
              {'"The trip began on the bus, with my classmates and our HCDC Learning Journal as we prepared for two company visits in Davao."'}
            </p>
          </Reveal>
        </div>
        <Exhibit
          photo={departurePhoto}
          group={[departurePhoto]}
          index={0}
          sizes="(min-width: 1152px) 1152px, 100vw"
          label="I"
        />
      </div>
    </section>
  )
}
