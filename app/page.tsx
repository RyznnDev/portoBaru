import { Hero } from './hero'
import { TentangSection } from '@/components/TentangSection'
import { LogoSlider } from '@/components/LogoSlider'
import { EducationSection } from '@/components/EducationSection'
import { GallerySection } from '@/components/GallerySection'
import { ContactSection } from '@/components/ContactSection'
import { Footer } from '@/components/Footer'
import { getPortfolioContent } from '@/lib/api'

export default async function Home() {
  const content = await getPortfolioContent()

  return (
    <>
      <Hero profile={content.profile} socialLinks={content.socialLinks} contactInfo={content.contactInfo} />
      <TentangSection profile={content.profile} tools={content.tools} techStacks={content.techStacks} />
      <LogoSlider />
      <EducationSection educations={content.educations} />
      <GallerySection projects={content.projects} certificates={content.certificates} favorites={content.favorites} />
      <ContactSection contactInfo={content.contactInfo} socialLinks={content.socialLinks} />
      <Footer profile={content.profile} contactInfo={content.contactInfo} socialLinks={content.socialLinks} />
    </>
  )
}
