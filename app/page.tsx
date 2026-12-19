import { Certificate } from '@/components/Certificate'
import { Departure } from '@/components/Departure'
import { Footer } from '@/components/Footer'
import { Hero } from '@/components/Hero'
import { Jairosoft } from '@/components/Jairosoft'
import { LightboxProvider } from '@/components/Lightbox'
import { Navbar } from '@/components/Navbar'
import { PLDT } from '@/components/PLDT'
import { Takeaways } from '@/components/Takeaways'

export default function Page() {
  return (
    <LightboxProvider>
      <Navbar />
      <main>
        <Hero />
        <Departure />
        <Jairosoft />
        <PLDT />
        <Takeaways />
        {/* Certificate stays hidden until certificatePhoto is set in data/photos.ts */}
        <Certificate />
      </main>
      <Footer />
    </LightboxProvider>
  )
}
