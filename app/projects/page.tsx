import Projects from '@/components/Projects'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'My Projects | Portfolio',
  description: 'Explore my portfolio of web, mobile, design, AI, and IoT projects.',
}

export default function ProjectsPage() {
  return <Projects />
} 