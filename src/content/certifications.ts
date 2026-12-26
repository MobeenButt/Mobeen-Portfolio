import type { Certification } from './types'

export const certifications: Certification[] = [
  {
    title: 'Fundamentals of Predictive Project Management',
    issuer: 'Project Management Institute',
    date: 'Sep 2025',
    credentialUrl: 'https://www.credly.com/badges/32132a8a-91a3-475e-bfb5-fc0587ee8f85/public_url',
    linkLabel: 'View badge',
  },
  {
    title: 'Fundamentals of Agile Project Management',
    issuer: 'Project Management Institute',
    date: 'Sep 2025',
    // The individual badge linked on LinkedIn currently leads to the Predictive award.
    credentialUrl: 'https://www.linkedin.com/in/mobeen-butt/details/certifications/',
    linkLabel: 'View on LinkedIn',
  },
  {
    title: 'Programming with JavaScript',
    issuer: 'Meta',
    date: 'Aug 2025',
    credentialId: 'L2OF5YCMF0N9',
    credentialUrl: 'https://www.coursera.org/account/accomplishments/verify/L2OF5YCMF0N9',
    linkLabel: 'View certificate',
  },
]
