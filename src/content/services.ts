import { Database, FileSearch, PanelsTopLeft } from 'lucide-react'

export const services = [
  {
    id: 'web-apps',
    title: 'Full-Stack Web Apps',
    icon: PanelsTopLeft,
    description: 'I build responsive dashboards and customer portals where people can manage accounts, track tasks and review progress.',
    action: 'Discuss a web app',
  },
  {
    id: 'apis',
    title: 'APIs & Databases',
    icon: Database,
    description: 'I design databases and build APIs that connect your apps, validate incoming data and control who can access each record.',
    action: 'Discuss a backend',
  },
  {
    id: 'document-search',
    title: 'AI Document Search',
    icon: FileSearch,
    description: 'I build search tools that answer questions about your PDFs and link each answer to the page where your team can verify it.',
    action: 'Discuss document search',
  },
]
