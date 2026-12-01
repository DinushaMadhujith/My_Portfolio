import { Github, Linkedin, Mail, BookOpen, Phone } from 'lucide-react'
import { profile, nav } from '../data/profile'

export default function Footer() {
  return (
    <footer className="border-t border-fg/10 px-5 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 md:flex-row">
        <div>
          <p className="font-display font-bold">{profile.name}</p>
          <p className="text-xs text-mut">Software Engineer · Team Project Lead</p>
        </div>
        <ul className="flex flex-wrap justify-center gap-5 text-sm text-mut">
          {nav.map(n => (
            <li key={n}>
              <a href={`#${n.toLowerCase()}`} className="hover:text-fg">
                {n}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex gap-3 text-mut">
          <a aria-label="GitHub" href={profile.github} target="_blank" rel="noreferrer" className="hover:text-fg">
            <Github size={18} />
          </a>
          <a aria-label="LinkedIn" href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-fg">
            <Linkedin size={18} />
          </a>
          <a aria-label="Medium" href={profile.medium} target="_blank" rel="noreferrer" className="hover:text-fg">
            <BookOpen size={18} />
          </a>
          <a aria-label="Email" href={`mailto:${profile.email}`} className="hover:text-fg">
            <Mail size={18} />
          </a>
          <a aria-label="Phone" href={`tel:${profile.phone}`} className="hover:text-fg">
            <Phone size={18} />
          </a>
        </div>
      </div>
      <p className="mt-6 text-center text-xs text-mut">
        © {new Date().getFullYear()} {profile.name}. Designed & Built by Dinusha Madhujith.
      </p>
    </footer>
  )
}
