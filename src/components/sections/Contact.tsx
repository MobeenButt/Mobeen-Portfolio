import { ArrowUpRight, Check, Copy, Mail, MapPin } from 'lucide-react'
import { useEffect, useState, type FormEvent } from 'react'
import { profile, projects, services } from '@/content'
import { Availability, SocialLinks } from '../social-links'

const timeFormat = new Intl.DateTimeFormat('en-US', {
  hour: 'numeric', minute: '2-digit', timeZone: profile.timezone,
})

function LocalTime() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 15000)
    return () => window.clearInterval(timer)
  }, [])
  return <span>{timeFormat.format(now)} local time</span>
}

export function Contact() {
  const params = new URLSearchParams(window.location.search)
  const project = projects.find(item => item.id === params.get('project'))
  const service = services.find(item => item.id === params.get('service'))
  const [copyStatus, setCopyStatus] = useState('')
  const [submitted, setSubmitted] = useState(false)

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopyStatus('Email copied')
    } catch {
      setCopyStatus('Select the email address above to copy it manually.')
    }
  }

  function prepareEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    for (const field of form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input, textarea')) {
      field.setCustomValidity(field.value.trim() ? '' : 'Please fill out this field.')
    }
    if (!form.reportValidity()) return

    const data = new FormData(form)
    const subject = String(data.get('subject')).trim()
    const body = `${String(data.get('message')).trim()}\r\n\r\n${data.get('name')}\r\n${data.get('email')}`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSubmitted(true)
  }

  return (
    <section className="page contact-page">
      <div className="wrap contact-layout">
        <div className="contact-copy">
          <Availability />
          <h1>Let’s Talk<span>.</span></h1>
          <p>Have a project in mind or a role to discuss? Tell me what you’re working on and how I can help.</p>
          <div className="address">
            <Mail size={20} />
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <button type="button" className="icon-btn" aria-label="Copy email address" onClick={copyAddress}>
              {copyStatus === 'Email copied' ? <Check size={17} /> : <Copy size={17} />}
            </button>
          </div>
          <span className="copy-status" role="status">{copyStatus}</span>
          <div className="address"><MapPin size={20} /> {profile.location} <LocalTime /></div>
          <SocialLinks withLabels />
        </div>
        <form className="panel message-form" onSubmit={prepareEmail} onInput={event => {
          const field = event.target
          if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) field.setCustomValidity('')
          setSubmitted(false)
        }}>
          <h2>Write a message</h2>
          <label>Your name<input type="text" name="name" placeholder="Full name" autoComplete="name" maxLength={80} required /></label>
          <label>Email address<input type="email" name="email" placeholder="you@example.com" autoComplete="email" maxLength={120} required /></label>
          <label>Subject<input type="text" name="subject" defaultValue={project?.title ?? service?.title}
            placeholder="What would you like to discuss?" maxLength={120} required /></label>
          <label>Message<textarea rows={5} placeholder="Tell me a little more…" name="message" maxLength={1200} required /></label>
          <button className="btn primary" type="submit">Open email draft <ArrowUpRight size={18} /></button>
          <p role="status">{submitted
            ? 'Send the draft in your email app. If it didn’t open, copy my address and message me directly.'
            : 'You’ll review and send the message in your email app.'}</p>
        </form>
      </div>
    </section>
  )
}
