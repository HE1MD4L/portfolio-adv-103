'use client'

import Image from 'next/image'
import { ArrowDown } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { heroPortrait } from '@/data/photos'
import { useLightbox } from './Lightbox'

export function Hero() {
  const reduce = useReducedMotion()
  const open = useLightbox()
  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 20, filter: 'blur(8px)' },
    animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
    transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as const },
  })

  return (
    <section id="hero" className="gallery-wall wall-warm relative flex min-h-[100svh] items-center overflow-hidden px-6 pb-24 pt-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_45%_60%_at_72%_35%,rgba(255,224,160,0.12),transparent_70%),radial-gradient(ellipse_40%_40%_at_10%_95%,rgba(139,92,246,0.08),transparent_70%)]"
      />
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 md:grid-cols-[1.15fr_1fr] md:gap-16">
        <div className="order-2 flex flex-col gap-8 md:order-1">
          <motion.div className="flex items-center gap-4" {...rise(0.1)}>
            <span className="rounded-[2px] border border-brass/50 px-3 py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.35em] text-brass">
              Now showing
            </span>
            <span className="font-sans text-xs uppercase tracking-[0.3em] text-muted-foreground">November 25, 2026</span>
          </motion.div>
          <motion.h1
            className="text-balance font-serif text-6xl leading-[0.95] text-foreground sm:text-7xl lg:text-8xl"
            {...rise(0.2)}
          >
            Davao <span className="italic text-brass-light">Educational</span> Trip
          </motion.h1>
          <motion.div className="brass-rule w-32" {...rise(0.3)} />
          <motion.p className="max-w-md text-pretty text-lg leading-relaxed text-muted-foreground" {...rise(0.35)}>
            Visits to Jairosoft and PLDT, November 25, 2026
          </motion.p>
          <motion.div className="wall-label flex w-fit flex-col gap-1" {...rise(0.45)}>
            <p className="font-serif text-xl text-foreground">Jeff Daren Rebote</p>
            <p className="font-sans text-sm text-muted-foreground">BSIT 3rd Year, Holy Cross of Davao College</p>
          </motion.div>
          <motion.div {...rise(0.55)}>
            <a
              href="#departure"
              className="group inline-flex items-center gap-3 border border-brass/70 px-7 py-3.5 font-sans text-xs font-medium uppercase tracking-[0.25em] text-brass transition-all duration-300 hover:bg-brass hover:text-background focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brass"
            >
              Explore the Journey
              <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden />
            </a>
          </motion.div>
        </div>

        <motion.div
          className="order-1 mx-auto w-full max-w-sm md:order-2 md:max-w-none"
          initial={reduce ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative flex flex-col gap-6 pt-6">
            <div aria-hidden className="picture-light" />
            <button
              type="button"
              onClick={() => open([heroPortrait], 0)}
              className="frame relative block w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brass"
              aria-label="View portrait larger"
            >
              <div className="frame-mat">
                <div className="frame-art aspect-[4/5] bg-gradient-to-b from-surface to-background">
                  <Image
                    src={heroPortrait.src || '/placeholder.svg'}
                    alt={heroPortrait.alt}
                    fill
                    priority
                    sizes="(min-width: 768px) 40vw, 90vw"
                    className="object-cover object-[50%_75%] scale-[1.35]"
                  />
                </div>
              </div>
            </button>
            <p className="wall-label self-center font-sans text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
              <span className="text-brass">Exhibit 00</span> · The Visitor
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
