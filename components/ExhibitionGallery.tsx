'use client'

import Image from 'next/image'
import { Maximize2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Photo } from '@/data/photos'
import { IllustrativeBadge, useLightbox } from './Lightbox'
import { Reveal } from './Reveal'

type ExhibitProps = {
  photo: Photo
  group: Photo[]
  index: number
  sizes: string
  className?: string
  label?: string
  priority?: boolean
  delay?: number
}

function labelMeta(photo: Photo) {
  if (photo.illustrative) return 'Reference image · Not from the visit'
  if (photo.category === 'document') return 'Document'
  return 'Photograph · November 25, 2026'
}

/** A single clickable museum exhibit: picture light, matted frame, and a wall label. */
export function Exhibit({ photo, group, index, sizes, className, label, priority, delay = 0 }: ExhibitProps) {
  const open = useLightbox()
  return (
    <Reveal as="figure" delay={delay} className={cn('relative flex flex-col gap-6 pt-6', className)}>
      <div aria-hidden className="picture-light" />
      <button
        type="button"
        onClick={() => open(group, index)}
        className="group frame relative block w-full hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brass"
        aria-label={`View larger: ${photo.caption}`}
      >
        <div className="frame-mat">
          <div className="frame-art" style={{ aspectRatio: `${photo.width} / ${photo.height}` }}>
            <Image
              src={photo.src || '/placeholder.svg'}
              alt={photo.alt}
              fill
              sizes={sizes}
              priority={priority}
              className="object-cover transition-transform duration-700 group-hover:scale-[1.015]"
            />
          </div>
        </div>
        {photo.illustrative && (
          <span className="absolute left-6 top-6 z-10 md:left-9 md:top-9">
            <IllustrativeBadge />
          </span>
        )}
        <span className="absolute bottom-6 right-6 z-10 flex size-9 items-center justify-center rounded-full bg-background/80 text-brass opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 md:bottom-9 md:right-9">
          <Maximize2 className="size-4" aria-hidden />
        </span>
      </button>
      <figcaption className="wall-label self-start">
        <div className="flex items-baseline gap-3">
          {label && <span className="font-sans text-[11px] font-semibold tabular-nums tracking-[0.25em] text-brass">{label}</span>}
          <span className={cn('text-pretty font-serif text-base leading-snug text-foreground', photo.illustrative && 'italic')}>
            {photo.caption}
          </span>
        </div>
        <span className="mt-1.5 block font-sans text-[10px] uppercase tracking-[0.22em] text-muted-foreground">{labelMeta(photo)}</span>
      </figcaption>
    </Reveal>
  )
}

/** Handwritten notes presented as a preserved record inside a museum display case. */
export function DocumentExhibit({
  photo,
  group,
  index,
  label,
  className,
}: {
  photo: Photo
  group: Photo[]
  index: number
  label?: string
  className?: string
}) {
  const open = useLightbox()
  return (
    <Reveal as="figure" className={cn('relative flex flex-col items-center gap-5 pt-6', className)}>
      <div aria-hidden className="picture-light" />
      <div className="w-full">
        <div className="vitrine-glass">
          <span aria-hidden className="absolute left-2 top-2 size-4 border-l border-t border-brass/70" />
          <span aria-hidden className="absolute right-2 top-2 size-4 border-r border-t border-brass/70" />
          <span aria-hidden className="absolute bottom-2 left-2 size-4 border-b border-l border-brass/70" />
          <span aria-hidden className="absolute bottom-2 right-2 size-4 border-b border-r border-brass/70" />
          <button
            type="button"
            onClick={() => open(group, index)}
            className="group relative block w-full overflow-hidden shadow-[0_18px_40px_-12px_rgba(0,0,0,0.9)] transition-transform duration-500 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brass"
            aria-label={`Open document to read and zoom: ${photo.caption}`}
          >
            <div className="relative" style={{ aspectRatio: `${photo.width} / ${photo.height}` }}>
              <Image src={photo.src || '/placeholder.svg'} alt={photo.alt} fill sizes="(min-width: 1024px) 480px, 90vw" className="object-cover" />
            </div>
            <span className="absolute bottom-4 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-background/85 px-4 py-2 font-sans text-xs text-foreground backdrop-blur">
              Tap to read & zoom
            </span>
          </button>
        </div>
        <div className="vitrine-base flex items-center justify-between gap-4">
          <span className="font-sans text-[11px] uppercase tracking-[0.25em] text-brass-light/80">Handwritten record</span>
          {label && <span className="font-sans text-xs tabular-nums tracking-[0.2em] text-brass">{label}</span>}
        </div>
      </div>
      <figcaption className="wall-label self-center text-center">
        <span className="font-hand text-2xl text-brass-light">{photo.caption}</span>
      </figcaption>
    </Reveal>
  )
}
