import { Mail } from 'lucide-react'
import { FaLinkedin } from 'react-icons/fa'
import { SiGithub } from 'react-icons/si'
import type { Profile } from './types'

const email = 'mobeen914butt@gmail.com'

export const profile: Profile = {
  name: 'Mobeen Butt',
  firstName: 'Mobeen',
  initials: 'MB',
  role: 'Full-Stack Developer',
  tagline: 'I build web applications and AI-powered tools with React, Node.js, .NET, and Python.',
  location: 'Lahore, Pakistan',
  timezone: 'Asia/Karachi',
  email,
  available: true,
  bio: [
    'I’m Mobeen, a full-stack developer based in Lahore. I work on both sides of an application, from the database queries behind a search box to the results someone sees on their screen.',
    'I completed a .NET and React internship at 10Pearls. My recent work explores how AI can help people find the right page in a long PDF or trace a software bug back to a code change.',
  ],
  socials: [
    { name: 'GitHub', url: 'https://github.com/MobeenButt', icon: SiGithub },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/mobeen-butt/', icon: FaLinkedin },
    { name: 'Email', url: `mailto:${email}`, icon: Mail },
  ],
}
