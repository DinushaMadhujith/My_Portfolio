import { useState } from 'react'
import { Mail, Phone, Github, Linkedin, BookOpen } from 'lucide-react'
import Section from '../components/Section'
import { profile } from '../data/profile'

const empty = { name: '', email: '', subject: '', message: '' }

export default function Contact() {
  const [v, setV] = useState(empty)
  const [er, setEr] = useState({})
  const [st, setSt] = useState('idle')

  const submit = async e => {
    e.preventDefault()
    const x = {}
    if (v.name.trim().length < 2) x.name = 'Enter your name'
    if (!/^\S+@\S+\.\S+$/.test(v.email)) x.email = 'Enter a valid email'
    if (v.subject.trim().length < 3) x.subject = 'Add a subject'
    if (v.message.trim().length < 10) x.message = 'Message needs at least 10 characters'
    setEr(x)
    if (Object.keys(x).length) return
    setSt('sending')
    try {
      if (profile.formEndpoint) {
        const r = await fetch(profile.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(v)
        })
        if (!r.ok) throw 0
      } else {
        window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
          v.subject
        )}&body=${encodeURIComponent(v.message + '\n\n— ' + v.name + ' (' + v.email + ')')}`
      }
      setSt('ok')
      setV(empty)
    } catch {
      setSt('error')
    }
  }

  const F = ({ k, label, area }) => {
    const P = area ? 'textarea' : 'input'
    return (
      <label className="block text-sm">
        <span className="text-mut">{label}</span>
        <P
          rows={area ? 5 : undefined}
          value={v[k]}
          onChange={e => setV({ ...v, [k]: e.target.value })}
          aria-invalid={!!er[k]}
          className="mt-1 w-full rounded-xl border border-fg/15 bg-fg/5 px-4 py-3 outline-none focus:border-brand"
        />
        {er[k] && (
          <span role="alert" className="text-xs text-red-400">
            {er[k]}
          </span>
        )}
      </label>
    )
  }

  const links = [
    { Icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
    { Icon: Phone, label: profile.phone, href: `tel:${profile.phone}` },
    { Icon: Linkedin, label: 'LinkedIn', href: profile.linkedin, external: true },
    { Icon: Github, label: 'GitHub', href: profile.github, external: true },
    { Icon: BookOpen, label: 'Medium', href: profile.medium, external: true }
  ]

  return (
    <Section id="contact" eyebrow="09 — Contact" title="Let's Build Something Great.">
      <div className="grid gap-12 lg:grid-cols-2">
        <div>
          <p className="text-lg text-mut">
            I'm always interested in innovative projects, collaboration opportunities, and challenges where technology can make a meaningful difference.
          </p>
          <div className="mt-8 space-y-3 text-sm">
            {links.map(({ Icon, label, href, external }) => (
              <a
                key={label}
                href={href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noreferrer' : undefined}
                className="card flex items-center gap-3 p-4"
              >
                <Icon size={18} className="shrink-0 text-brand" />
                <span>{label}</span>
              </a>
            ))}
          </div>
        </div>
        <form onSubmit={submit} noValidate className="card space-y-4 p-6 hover:translate-y-0">
          <F k="name" label="Name" />
          <F k="email" label="Email" />
          <F k="subject" label="Subject" />
          <F k="message" label="Message" area />
          <button
            disabled={st === 'sending'}
            className="btn w-full justify-center bg-gradient-to-r from-brand to-azure text-white disabled:opacity-60"
          >
            {st === 'sending' ? 'Sending…' : 'Send message'}
          </button>
          <p aria-live="polite" className="text-sm">
            {st === 'ok' && <span className="text-green-400">Thanks — your message is on its way.</span>}
            {st === 'error' && (
              <span className="text-red-400">Something went wrong. Please email me directly.</span>
            )}
          </p>
        </form>
      </div>
    </Section>
  )
}
