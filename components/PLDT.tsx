import { Camera } from 'lucide-react'
import { pldtPhotos } from '@/data/photos'
import { DocumentExhibit, Exhibit } from './ExhibitionGallery'
import { GlassPanel, Reflection, SectionHeading } from './GlassPanel'
import { Reveal } from './Reveal'

const [building, discussion, vitro, groupPhoto, dataCenter, notes] = pldtPhotos

const highlights = [
  { title: 'Power redundancy', body: 'Redundancy everywhere, with backup and main power lines.' },
  { title: 'Environmental control', body: 'Precision air conditioning with a labeled cold aisle and sensors.' },
  { title: 'Humidity control', body: 'Humidity kept in a set range.' },
  { title: 'Fire protection', body: 'Novec 1230 fire suppression with a high sensitivity smoke detector.' },
  { title: 'Power continuity', body: 'A UPS and rectifier cleaning the electricity from Davao Light.' },
  { title: 'Network infrastructure', body: 'Multimode fiber with MPO cables, two firewalls, and Cisco in primary transport.' },
]

const handwrittenAdditions = [
  'PAC units with redundancy',
  '40–60% humidity',
  'Labeled cold aisles and sensors',
  'Novec 1230 fire suppression',
  'VESDA and high-sensitivity detectors',
  'Dual firewalls',
  'Dual server racks',
  'Color-coded main and backup power lines',
  'UPS systems',
  'DC gateway failover',
]

const reflection = [
  'The visit to PLDT Vitro Davao helped me appreciate how important organization, environmental control, and redundancy are in maintaining a data center. I learned that keeping a data center operational involves more than just servers and networking equipment. Temperature and humidity must be carefully controlled, with PAC units, labeled cold aisles, and sensors helping maintain proper airflow. I was also impressed by the different safety measures, including Novec 1230 fire suppression and high-sensitivity detection systems.',
  'Another important lesson was how much preparation goes into ensuring uninterrupted power and connectivity. The use of dual firewalls, dual server racks, main and backup power lines, UPS systems, and DC gateway failover showed me that reliability comes from having systems prepared for unexpected problems. Since we were not allowed to take photographs inside, my handwritten notes became an important record of what I learned during the tour. Overall, the visit gave me a better appreciation of how carefully a data center must be designed, maintained, and protected.',
]

export function PLDT() {
  return (
    <section id="pldt" className="gallery-wall wall-cool relative overflow-hidden px-6 pb-40 pt-28 md:pb-48 md:pt-36">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_35%_at_85%_10%,rgba(124,140,248,0.13),transparent_70%),radial-gradient(ellipse_45%_35%_at_10%_70%,rgba(124,140,248,0.07),transparent_70%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.04] [background-image:linear-gradient(rgba(255,255,255,1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,1)_1px,transparent_1px)] [background-size:64px_64px]"
      />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-24 md:gap-32">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div className="order-2 flex flex-col justify-center gap-10 lg:order-1">
            <Reveal>
              <SectionHeading eyebrow="Room III · Afternoon" title="PLDT, Vitro Davao" meta="November 25, 2026" />
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
                {
                  "PLDT's Vitro Davao data center was the most organized place we visited. Everything had its place, from the labeled server racks to the color coded power lines. It was clear that every part of the system is carefully planned and kept in order."
                }
              </p>
            </Reveal>
            <Reveal delay={0.2} className="flex flex-col gap-4">
              <p className="eyebrow text-cool">Activities</p>
              <ul className="grid gap-3 sm:grid-cols-2">
                {['A talk on Network Function Virtualization.', 'A tour of the data center.'].map((a, i) => (
                  <li key={a} className="plaque flex flex-col gap-1 p-4">
                    <span className="font-sans text-[11px] uppercase tracking-[0.25em] text-muted-foreground">Part {i + 1}</span>
                    <span className="font-serif text-lg text-foreground">{a}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.3}>
              <GlassPanel className="flex items-start gap-3 p-4">
                <Camera className="relative z-10 mt-0.5 size-4 shrink-0 text-cool" aria-hidden />
                <p className="relative z-10 text-sm leading-relaxed text-muted-foreground">
                  Photos were not allowed inside, so I recorded what we were shown in my notes.
                </p>
              </GlassPanel>
            </Reveal>
          </div>
          <Exhibit
            photo={building}
            group={pldtPhotos}
            index={0}
            className="order-1 lg:order-2"
            sizes="(min-width: 1024px) 45vw, 100vw"
            label="01"
          />
        </div>

        <div className="flex flex-col gap-10">
          <Reveal className="flex flex-col gap-3 md:max-w-2xl">
            <p className="eyebrow text-cool">Exhibition sequence</p>
            <h3 className="font-serif text-4xl text-foreground md:text-5xl">The visit, in order</h3>
          </Reveal>
          <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-12 md:gap-8">
            <Exhibit photo={discussion} group={pldtPhotos} index={1} className="md:col-span-12" sizes="(min-width: 1152px) 1152px, 100vw" label="02" />
            <Exhibit photo={vitro} group={pldtPhotos} index={2} className="md:col-span-6" sizes="(min-width: 768px) 50vw, 100vw" label="03" />
            <Exhibit photo={groupPhoto} group={pldtPhotos} index={3} className="md:col-span-6 md:mt-16" sizes="(min-width: 768px) 50vw, 100vw" label="04" delay={0.1} />
            <div className="flex flex-col gap-4 md:col-span-8 md:col-start-3">
              <Exhibit photo={dataCenter} group={pldtPhotos} index={4} sizes="(min-width: 768px) 66vw, 100vw" label="05" />
              <p className="px-1 text-sm leading-relaxed text-muted-foreground">
                This is a reference image only. It is not a photograph of PLDT Vitro Davao and does not show the actual racks, layout, or
                interior of the facility we toured.
              </p>
            </div>
          </div>
        </div>

        <div className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <DocumentExhibit photo={notes} group={pldtPhotos} index={5} label="06" className="lg:sticky lg:top-24" />
          <div className="flex flex-col gap-10">
            <Reveal className="flex flex-col gap-3">
              <p className="eyebrow text-cool">From the tour</p>
              <h3 className="font-serif text-4xl text-foreground md:text-5xl">Notes highlights</h3>
            </Reveal>
            <ol className="grid gap-4 sm:grid-cols-2">
              {highlights.map((h, i) => (
                <Reveal as="li" key={h.title} delay={(i % 2) * 0.08}>
                  <GlassPanel className="flex h-full flex-col gap-2 p-5">
                    <span className="relative z-10 font-sans text-xs tabular-nums tracking-[0.2em] text-cool">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="relative z-10 font-serif text-xl text-foreground">{h.title}</span>
                    <span className="relative z-10 text-sm leading-relaxed text-muted-foreground">{h.body}</span>
                  </GlassPanel>
                </Reveal>
              ))}
            </ol>
            <Reveal>
              <div className="flex flex-col gap-4 rounded-[2px] border border-dashed border-brass/30 p-6">
                <p className="font-hand text-2xl text-brass-light">My handwritten notes also mention</p>
                <ul className="flex flex-wrap gap-2">
                  {handwrittenAdditions.map((item) => (
                    <li key={item} className="rounded-[2px] border border-glass-border bg-background/50 px-3 py-1 text-sm text-muted-foreground">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal>
          <Reflection title="What PLDT taught me" paragraphs={reflection} />
        </Reveal>
      </div>
    </section>
  )
}
