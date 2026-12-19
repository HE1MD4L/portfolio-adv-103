'use client'

import Image from 'next/image'
import { ChevronLeft, ChevronRight, RotateCcw, X, ZoomIn, ZoomOut } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import type { Photo } from '@/data/photos'

type LightboxState = { photos: Photo[]; index: number } | null

const LightboxContext = createContext<(photos: Photo[], index: number) => void>(() => {})

export const useLightbox = () => useContext(LightboxContext)

const MIN_SCALE = 1
const MAX_SCALE = 5
const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v))

export function LightboxProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<LightboxState>(null)
  const open = useCallback((photos: Photo[], index: number) => setState({ photos, index }), [])

  return (
    <LightboxContext.Provider value={open}>
      {children}
      <AnimatePresence>{state && <Viewer state={state} setState={setState} />}</AnimatePresence>
    </LightboxContext.Provider>
  )
}

function Viewer({
  state,
  setState,
}: {
  state: NonNullable<LightboxState>
  setState: React.Dispatch<React.SetStateAction<LightboxState>>
}) {
  const { photos, index } = state
  const current = photos[index]
  const reduce = useReducedMotion()
  const [scale, setScale] = useState(1)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const closeRef = useRef<HTMLButtonElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const pointers = useRef(new Map<number, { x: number; y: number }>())
  const gesture = useRef<{ startDist: number; startScale: number; lastX: number; lastY: number; startX: number; moved: boolean } | null>(null)

  const close = useCallback(() => setState(null), [setState])
  const reset = useCallback(() => {
    setScale(1)
    setOffset({ x: 0, y: 0 })
  }, [])
  const go = useCallback(
    (dir: 1 | -1) => {
      reset()
      setState((s) => (s ? { ...s, index: (s.index + dir + s.photos.length) % s.photos.length } : s))
    },
    [reset, setState],
  )
  const zoomBy = useCallback((factor: number) => {
    setScale((s) => {
      const next = clamp(s * factor, MIN_SCALE, MAX_SCALE)
      if (next === 1) setOffset({ x: 0, y: 0 })
      return next
    })
  }, [])

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    const previousFocus = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = previousOverflow
      previousFocus?.focus()
    }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      else if (e.key === 'ArrowRight') go(1)
      else if (e.key === 'ArrowLeft') go(-1)
      else if (e.key === '+' || e.key === '=') zoomBy(1.4)
      else if (e.key === '-') zoomBy(1 / 1.4)
      else if (e.key === '0') reset()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [close, go, zoomBy, reset])

  useEffect(() => {
    const el = stageRef.current
    if (!el) return
    const onWheel = (e: WheelEvent) => {
      e.preventDefault()
      zoomBy(e.deltaY < 0 ? 1.15 : 1 / 1.15)
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [zoomBy])

  const distance = () => {
    const [a, b] = [...pointers.current.values()]
    return Math.hypot(a.x - b.x, a.y - b.y)
  }

  const onPointerDown = (e: React.PointerEvent) => {
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    gesture.current = {
      startDist: pointers.current.size === 2 ? distance() : 0,
      startScale: scale,
      lastX: e.clientX,
      lastY: e.clientY,
      startX: e.clientX,
      moved: false,
    }
  }

  const onPointerMove = (e: React.PointerEvent) => {
    if (!pointers.current.has(e.pointerId) || !gesture.current) return
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    const g = gesture.current
    if (pointers.current.size === 2 && g.startDist > 0) {
      const next = clamp((g.startScale * distance()) / g.startDist, MIN_SCALE, MAX_SCALE)
      setScale(next)
      if (next === 1) setOffset({ x: 0, y: 0 })
      g.moved = true
      return
    }
    const dx = e.clientX - g.lastX
    const dy = e.clientY - g.lastY
    if (Math.abs(e.clientX - g.startX) > 6) g.moved = true
    g.lastX = e.clientX
    g.lastY = e.clientY
    if (scale > 1) setOffset((o) => ({ x: o.x + dx, y: o.y + dy }))
  }

  const onPointerUp = (e: React.PointerEvent) => {
    const g = gesture.current
    const wasSingle = pointers.current.size === 1
    pointers.current.delete(e.pointerId)
    if (!g) return
    if (wasSingle && scale === 1) {
      const swipe = e.clientX - g.startX
      if (Math.abs(swipe) > 60) go(swipe < 0 ? 1 : -1)
      else if (!g.moved && e.target === e.currentTarget) close()
    }
    if (pointers.current.size === 0) gesture.current = null
  }

  const controlClass =
    'glass flex size-11 items-center justify-center rounded-full text-foreground transition-colors hover:bg-primary/30 focus-visible:outline-2 focus-visible:outline-lavender disabled:opacity-40'

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`Image viewer: ${current.caption}`}
      className="fixed inset-0 z-[100] flex flex-col bg-background/95 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduce ? 0 : 0.25 }}
    >
      <div className="flex items-center justify-between gap-4 px-4 py-3 md:px-6">
        <p className="font-sans text-sm text-muted-foreground" aria-live="polite">
          {index + 1} / {photos.length}
        </p>
        <div className="flex items-center gap-2">
          <button type="button" className={controlClass} onClick={() => zoomBy(1 / 1.4)} disabled={scale <= 1} aria-label="Zoom out">
            <ZoomOut className="size-5" aria-hidden />
          </button>
          <span className="w-12 text-center font-sans text-xs tabular-nums text-muted-foreground">{Math.round(scale * 100)}%</span>
          <button type="button" className={controlClass} onClick={() => zoomBy(1.4)} disabled={scale >= MAX_SCALE} aria-label="Zoom in">
            <ZoomIn className="size-5" aria-hidden />
          </button>
          <button type="button" className={controlClass} onClick={reset} disabled={scale === 1} aria-label="Reset zoom">
            <RotateCcw className="size-5" aria-hidden />
          </button>
          <button ref={closeRef} type="button" className={controlClass} onClick={close} aria-label="Close viewer">
            <X className="size-5" aria-hidden />
          </button>
        </div>
      </div>

      <div
        ref={stageRef}
        className="relative flex-1 touch-none select-none overflow-hidden"
        style={{ cursor: scale > 1 ? 'grab' : 'zoom-in' }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onDoubleClick={() => (scale > 1 ? reset() : zoomBy(2))}
      >
        <div
          className="pointer-events-none absolute inset-4 md:inset-8"
          style={{
            transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${scale})`,
            transition: gesture.current ? 'none' : 'transform 0.2s ease-out',
          }}
        >
          <Image
            key={current.id}
            src={current.src || '/placeholder.svg'}
            alt={current.alt}
            fill
            unoptimized
            sizes="100vw"
            className="object-contain"
            draggable={false}
          />
        </div>

        {photos.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              onPointerDown={(e) => e.stopPropagation()}
              onPointerUp={(e) => e.stopPropagation()}
              className={`${controlClass} absolute left-3 top-1/2 -translate-y-1/2 md:left-6`}
              aria-label="Previous image"
            >
              <ChevronLeft className="size-5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              onPointerDown={(e) => e.stopPropagation()}
              onPointerUp={(e) => e.stopPropagation()}
              className={`${controlClass} absolute right-3 top-1/2 -translate-y-1/2 md:right-6`}
              aria-label="Next image"
            >
              <ChevronRight className="size-5" aria-hidden />
            </button>
          </>
        )}
      </div>

      <div className="flex flex-col items-center gap-1 px-6 pb-5 pt-3 text-center">
        {current.illustrative && <IllustrativeBadge />}
        <p className="max-w-2xl text-pretty font-serif text-lg italic leading-relaxed text-foreground">{current.caption}</p>
        <p className="hidden font-sans text-xs text-muted-foreground md:block">
          Scroll or pinch to zoom · drag to pan · arrow keys to browse · Esc to close
        </p>
      </div>
    </motion.div>
  )
}

export function IllustrativeBadge() {
  return (
    <span className="inline-flex items-center rounded-full border border-amber/40 bg-background/80 px-3 py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-amber backdrop-blur">
      Illustrative image
    </span>
  )
}
