import { Award, BookOpen, ExternalLink, GraduationCap } from 'lucide-react'
import Section, { Reveal } from '../components/Section'
import { certifications, education } from '../data/content'
import { profile } from '../data/profile'

export default function Education() {
  return (
    <Section id="education" eyebrow="06 — Education" title="Academic foundation.">
      <div className="grid gap-5 md:grid-cols-2">
        {education.map((e, i) => {
          const Icon = i === 0 ? GraduationCap : BookOpen
          const sub =
            i === 0
              ? [profile.university || e.institution, profile.gradYear || e.period].filter(Boolean).join(' · ')
              : [e.institution, e.period].filter(Boolean).join(' · ')
          return (
            <Reveal key={e.degree} delay={i * 0.08}>
              <div className="card flex h-full flex-col gap-5 p-8 sm:flex-row sm:items-start">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-brand/25 bg-brand/10">
                  <Icon className="text-brand" size={24} />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-bold">{e.degree}</h3>
                    {e.status === 'Reading' && (
                      <span className="rounded-full border border-cyan2/30 bg-cyan2/10 px-2.5 py-0.5 font-mono text-[11px] text-cyan2">
                        Reading
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-mut">{sub}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {e.tags.map(t => (
                      <li key={t} className="rounded-full bg-fg/5 px-3 py-1 text-xs text-mut">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          )
        })}
      </div>

      <Reveal delay={0.14}>
        <div className="mt-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-display text-xl font-bold">Certifications & Courses</h3>
            <a
              href={profile.certificationsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-brand transition hover:text-cyan2"
            >
              View All on LinkedIn <ExternalLink size={13} />
            </a>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map(c => (
              <a
                key={`${c.title}-${c.issuer}`}
                href={c.url}
                target="_blank"
                rel="noreferrer"
                className="card group flex items-start gap-3.5 p-5"
              >
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-brand/25 bg-brand/10 text-brand">
                  <Award size={18} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold transition group-hover:text-brand">{c.title}</p>
                  <p className="mt-0.5 text-sm text-mut">{c.issuer}</p>
                </div>
                <ExternalLink
                  size={14}
                  className="mt-1 shrink-0 text-mut transition group-hover:text-brand"
                />
              </a>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
