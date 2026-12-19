import { jairosoftSpeakers, type Photo } from '@/data/photos'
import { Exhibit } from './ExhibitionGallery'
import { Reveal } from './Reveal'

/** Desktop placement for each of the six speakers, in order, on a 12-column grid. */
const layout = [
  'lg:col-span-7',
  'lg:col-span-5 lg:mt-24',
  'lg:col-span-4',
  'lg:col-span-4',
  'lg:col-span-4 lg:mt-24',
  'sm:col-span-2 lg:col-span-8 lg:col-start-3',
]

export function JairosoftSpeakers({ group, startIndex }: { group: Photo[]; startIndex: number }) {
  return (
    <div className="flex flex-col gap-12">
      <Reveal className="flex flex-col gap-4 md:max-w-2xl">
        <p className="eyebrow">Gallery · Six photographs</p>
        <h3 className="text-balance font-serif text-4xl text-foreground md:text-5xl">The People Behind the Presentation</h3>
        <p className="text-pretty leading-relaxed text-muted-foreground">
          These photographs document the talks and presentations given during the Jairosoft visit, both at the podium and over the video call.
        </p>
      </Reveal>
      <div className="grid grid-cols-1 items-start gap-6 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
        {jairosoftSpeakers.map((speaker, i) => (
          <Exhibit
            key={speaker.id}
            photo={speaker}
            group={group}
            index={startIndex + i}
            className={layout[i]}
            label={String(i + 1).padStart(2, '0')}
            delay={(i % 3) * 0.08}
            sizes="(min-width: 1024px) 50vw, (min-width: 640px) 50vw, 100vw"
          />
        ))}
      </div>
    </div>
  )
}
