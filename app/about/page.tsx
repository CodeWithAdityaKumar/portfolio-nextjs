import AboutDetailed from '@/components/AboutDetailed'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Me | Portfolio',
  description: 'Learn more about Aditya Kumar, a web developer and designer with expertise in frontend and backend technologies.',
}

export default function AboutPage() {
  return <AboutDetailed />
} 