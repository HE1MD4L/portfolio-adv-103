import { certificatePhoto } from '@/data/photos'
import { Exhibit } from './ExhibitionGallery'
import { SectionHeading } from './GlassPanel'
import { Reveal } from './Reveal'

/**
 * Renders nothing until `certificatePhoto` is set in data/photos.ts —
 * see the CERTIFICATE comment there for how to add your image.
 */
export function Certificate() {
  if (!certificatePhoto) return null

  return (
    <section id="certificate" className="gallery-wall relative overflow-hidden px-6 pb-40 pt-28 [--wall:#0e0d10] md:pb-48 md:pt-36">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[70%] w-[min(900px,100%)] -translate-x-1/2 bg-[radial-gradient(ellipse_50%_60%_at_50%_0%,rgba(255,224,160,0.14),transparent_70%)]"
      />
      <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-14">
        <Reveal>
          <SectionHeading eyebrow="Room V · The Final Exhibit" title="Certificate" align="center" />
        </Reveal>
        <div className="w-full rounded-[2px] border border-brass/25 p-3 shadow-[0_0_90px_-20px_rgba(255,214,140,0.25)] md:p-5">
          <Exhibit photo={certificatePhoto} group={[certificatePhoto]} index={0} sizes="(min-width: 896px) 896px, 100vw" />
        </div>
      </div>
    </section>
  )
}
