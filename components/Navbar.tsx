'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import { certificatePhoto } from '@/data/photos'

const links = [
  { id: 'departure', label: 'Departure' },
  { id: 'jairosoft', label: 'Jairosoft' },
  { id: 'pldt', label: 'PLDT' },
  { id: 'takeaways', label: 'Takeaways' },
  ...(certificatePhoto ? [{ id: 'certificate', label: 'Certificate' }] : []),
]

export function Navbar() {
  const [active, setActive] = useState<string>('')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting)
        if (visible.length) setActive(visible[0].target.id)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    for (const id of ['hero', ...links.map((l) => l.id)]) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [])

  return (
    <nav aria-label="Exhibition rooms" className="fixed inset-x-0 top-3 z-50 flex justify-center px-3">
      <div className="glass flex max-w-full items-center gap-1 overflow-x-auto rounded-full bg-background/40 p-1.5 [scrollbar-width:none]">
        <a href="#hero" className="shrink-0 px-3 font-serif text-sm text-foreground">
          D<span className="text-brass">.</span>E<span className="text-brass">.</span>T
        </a>
        {links.map((link) => {
          const isActive = active === link.id
          return (
            <a
              key={link.id}
              href={`#${link.id}`}
              aria-current={isActive ? 'true' : undefined}
              className={cn(
                'relative shrink-0 rounded-full px-3.5 py-1.5 font-sans text-sm transition-colors duration-300',
                isActive ? 'bg-brass/15 text-foreground' : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {link.label}
              <span
                className={cn(
                  'absolute inset-x-3 -bottom-px h-px bg-brass transition-opacity duration-300',
                  isActive ? 'opacity-100' : 'opacity-0',
                )}
                aria-hidden
              />
            </a>
          )
        })}
      </div>
    </nav>
  )
}
