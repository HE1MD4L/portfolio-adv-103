export type ExhibitionSection = 'hero' | 'departure' | 'jairosoft' | 'jairosoft-speakers' | 'pldt' | 'certificate'

export type PhotoCategory = 'portrait' | 'group' | 'architecture' | 'presentation' | 'speaker' | 'notes' | 'reference' | 'document'

export type Photo = {
  id: string
  filename: string
  src: string
  caption: string
  alt: string
  section: ExhibitionSection
  order: number
  category: PhotoCategory
  illustrative: boolean
  width: number
  height: number
}

const path = (filename: string) => `/images/${encodeURIComponent(filename)}`

function photo(entry: Omit<Photo, 'src' | 'illustrative'> & { illustrative?: boolean }): Photo {
  return { ...entry, src: path(entry.filename), illustrative: entry.illustrative ?? false }
}

export const heroPortrait = photo({
  id: 'formal-portrait',
  filename: 'formal_photo.png',
  caption: 'Jeff Daren Rebote',
  alt: 'Formal portrait of Jeff Daren Rebote wearing a beige suit and tie, smiling',
  section: 'hero',
  order: 1,
  category: 'portrait',
  width: 600,
  height: 600,
})

export const departurePhoto = photo({
  id: 'before-departure',
  filename: 'BEFORE DEPARTURE.jpg',
  caption: 'Before Departure',
  alt: 'Classmates and teachers seated inside the bus, smiling at the camera before leaving for the company visits',
  section: 'departure',
  order: 1,
  category: 'group',
  width: 2048,
  height: 1536,
})

export const jairosoftPhotos = {
  building: photo({
    id: 'jairosoft-building',
    filename: 'Jairosoft.jpg',
    caption: 'The Jairosoft building',
    alt: 'Low-angle view of the blue glass facade of the Jairosoft JIT building reflecting clouds and pine trees',
    section: 'jairosoft',
    order: 1,
    category: 'architecture',
    width: 1536,
    height: 2048,
  }),
  bubble: photo({
    id: 'bubble-discussion',
    filename: 'bubble discussion.jpg',
    caption: 'The talk on Bubble',
    alt: 'A presenter at a podium beside a projected slide reading "What is bubble?" while students sit and listen',
    section: 'jairosoft',
    order: 2,
    category: 'presentation',
    width: 1536,
    height: 2048,
  }),
  example: photo({
    id: 'bubble-example-website',
    filename: 'bubble-example-website.jpg',
    caption: 'An example website shown during the talk',
    alt: 'Projected screen showing the eLMS e-Learning Management System logo during a video call',
    section: 'jairosoft',
    order: 3,
    category: 'presentation',
    width: 2048,
    height: 1536,
  }),
  group: photo({
    id: 'jairosoft-group',
    filename: 'Jairosoft_group_picture.jpg',
    caption: 'Group photo outside Jairosoft',
    alt: 'Large group of students and staff standing on the lawn in front of the blue glass Jairosoft JIT building',
    section: 'jairosoft',
    order: 10,
    category: 'group',
    width: 1536,
    height: 2048,
  }),
  notes: photo({
    id: 'jairosoft-notes',
    filename: 'jairosoft_notes.jpg',
    caption: 'My handwritten notes from Jairosoft',
    alt: 'Handwritten notebook page titled Notes, Company: Jairosoft, Date 11-25-2026, describing no-code tools, industry practice, and AI as a teammate',
    section: 'jairosoft',
    order: 11,
    category: 'notes',
    width: 1398,
    height: 2048,
  }),
}

const speakerAlt = [
  'A speaker at the podium presenting a Takeaways slide: secure the connection, keep people collaborating, fix issues fast remotely',
  'A speaker holding a microphone at the podium while a remote presenter appears on the projected video call',
  'A speaker reading from a laptop at the podium beside a projected screen',
  'A remote speaker appearing on the projected video call screen with the Jairosoft logo',
  'A speaker in a white polo at the podium with a slide about software being built by teams',
  'A speaker at the podium presenting a project board on the projected screen',
]

export const jairosoftSpeakers: Photo[] = speakerAlt.map((alt, i) =>
  photo({
    id: `jairosoft-speaker-${i + 1}`,
    filename: `JairosoftSpeaker${i + 1}.jpg`,
    caption: `Jairosoft Speaker ${i + 1}`,
    alt,
    section: 'jairosoft-speakers',
    order: 4 + i,
    category: 'speaker',
    width: i === 3 ? 1536 : 2048,
    height: i === 3 ? 2048 : 1536,
  }),
)

/** Exact exhibition order: building, discussion, Vitro, group, illustrative data center, then notes. */
export const pldtPhotos: Photo[] = [
  photo({
    id: 'pldt-building',
    filename: 'PLDT.jpg',
    caption: 'The PLDT and Smart building',
    alt: 'Students in matching CET Educ-Tour shirts walking toward the white PLDT and Smart building under a blue sky',
    section: 'pldt',
    order: 1,
    category: 'architecture',
    width: 1536,
    height: 2048,
  }),
  photo({
    id: 'pldt-discussion',
    filename: 'PLDT DISCUSSION.jpg',
    caption: 'The discussion during our PLDT visit',
    alt: 'Students seated in rows listening to two presenters inside the PLDT Innolab room',
    section: 'pldt',
    order: 2,
    category: 'presentation',
    width: 2048,
    height: 1536,
  }),
  photo({
    id: 'pldt-vitro',
    filename: 'PLDT VITRO.jpg',
    caption: 'Inside the Vitro Davao visit',
    alt: 'A group of students posing in front of the Vitro Davao ePLDT sign on a wood-panelled wall',
    section: 'pldt',
    order: 3,
    category: 'group',
    width: 2048,
    height: 1536,
  }),
  photo({
    id: 'pldt-group',
    filename: 'PLDT-GROUP-PICTURE.jpg',
    caption: 'Group photograph during the PLDT visit',
    alt: 'Large group of seated students in white shirts inside the PLDT Innolab room',
    section: 'pldt',
    order: 4,
    category: 'group',
    width: 2048,
    height: 1536,
  }),
  photo({
    id: 'data-center-example',
    filename: 'data-center-shot.webp',
    caption: 'An example of what a data center might look like — not an exact replica of PLDT Vitro Davao.',
    alt: 'Illustrative reference image of a generic data center aisle lined with server racks and colored fiber cables',
    section: 'pldt',
    order: 5,
    category: 'reference',
    illustrative: true,
    width: 1800,
    height: 1080,
  }),
  photo({
    id: 'pldt-notes',
    filename: 'notes_PLDT.jpg',
    caption: 'My handwritten notes, part 1',
    alt: 'Handwritten notebook page titled Notes, Company: PLDT (Vitro), Date 11-25-2026, describing environmental control, safety, and redundancy',
    section: 'pldt',
    order: 6,
    category: 'notes',
    width: 1440,
    height: 2047,
  }),
]

/*
 * ─── CERTIFICATE ────────────────────────────────────────────────────────────
 * The Certificate section and its nav link stay hidden while this is `null`.
 *
 * To show your certificate on the live site:
 *   1. Put the image file in /public/images/  (for example: CERTIFICATE.jpg)
 *   2. Replace `null` below with the commented-out entry, updating the
 *      filename, width, and height to match your actual file.
 *
 * export const certificatePhoto: Photo | null = photo({
 *   id: 'certificate',
 *   filename: 'CERTIFICATE.jpg',
 *   caption: 'Certificate of Completion',
 *   alt: 'Certificate of Completion awarded to Jeff Daren Rebote for the Davao Educational Trip',
 *   section: 'certificate',
 *   order: 1,
 *   category: 'document',
 *   width: 2048,
 *   height: 1448,
 * })
 * ────────────────────────────────────────────────────────────────────────────
 */
export const certificatePhoto: Photo | null = photo({
  id: 'certificate',
  filename: 'CERTIFICATE.jpg',
  caption: 'Certificate of Completion',
  alt: 'Certificate of Completion from World of Adventures Travel and Tours, awarded to Jeff Daren S. Rebote for the Educational Tour in Davao on November 25, 2026, signed for PLDT Vitro Inc. and Jairosoft Inc.',
  section: 'certificate',
  order: 1,
  category: 'document',
  width: 2048,
  height: 1587,
})
