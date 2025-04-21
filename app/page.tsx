import Hero from '@/components/Hero'
import AboutPreview from '@/components/AboutPreview'
import ProjectsPreview from '@/components/ProjectsPreview'
import SkillsPreview from '@/components/SkillsPreview'
import ServicesPreview from '@/components/ServicesPreview'
import ContactPreview from '@/components/ContactPreview'

export default function Home() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <ServicesPreview />
      <ProjectsPreview />
      <SkillsPreview />
      <ContactPreview />
    </>
  )
}
