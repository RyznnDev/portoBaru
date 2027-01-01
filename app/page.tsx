import { Hero } from './hero'
import { TentangSection } from '@/components/TentangSection'
import { LogoSlider } from '@/components/LogoSlider'
import { EducationSection } from '@/components/EducationSection'
import { GallerySection } from '@/components/GallerySection'
import { ContactSection } from '@/components/ContactSection'
import { Footer } from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Hero />
      <TentangSection />
      <LogoSlider />
      <EducationSection />
      <GallerySection />
      <ContactSection />
      <Footer />
    </>
  )
}
