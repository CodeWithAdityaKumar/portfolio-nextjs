import SkillsDetailed from '@/components/SkillsDetailed'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'My Skills | Portfolio',
  description: 'Explore my technical skills and proficiency in various programming languages and tools.',
}

export default function SkillsPage() {
  return <SkillsDetailed />
} 