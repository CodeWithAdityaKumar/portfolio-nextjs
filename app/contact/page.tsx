import ContactDetailed from '@/components/ContactDetailed'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact Me | Portfolio',
  description: 'Get in touch with Aditya Kumar for project collaborations, inquiries, or just to say hello.',
}

export default function ContactPage() {
  return <ContactDetailed />
} 