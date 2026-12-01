import { Download, FileText } from 'lucide-react'
import Section, { Reveal } from '../components/Section'
import { highlights, journey } from '../data/content'
import cvPdf from '../assets/CV_S_H_D_Madhujith_New_Update.pdf'

export default function About() {
  return (
    <Section id="about" eyebrow="01 — About" title="Turning business requirements into reliable software.">
      <div className="grid gap-12 lg:grid-cols-2">
        <Reveal>
          <p className="text-lg leading-relaxed text-mut">
            I'm an IT graduate and software engineer with hands-on experience in enterprise software development, full-stack application development, database systems, API integration, and technical project coordination. I enjoy transforming business requirements into reliable, scalable, and user-friendly software solutions.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={cvPdf}
              download="CV_S_H_D_Madhujith.pdf"
              className="btn bg-gradient-to-r from-brand to-azure text-white shadow-lg shadow-brand/25"
            >
              <Download size={16} /> Download CV
            </a>
            <a
              href={cvPdf}
              target="_blank"
              rel="noreferrer"
              className="btn border border-fg/20 hover:bg-fg/5"
            >
              <FileText size={16} /> View CV
            </a>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-4">
            {highlights.map(h => (
              <div key={h} className="card p-5 text-sm font-medium">
                {h}
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <ol className="relative space-y-8 border-l border-fg/15 pl-8">
            {journey.map(j => (
              <li key={j.t} className="relative">
                <i className="absolute -left-[37px] top-1.5 h-3 w-3 rounded-full bg-brand ring-4 ring-brand/20" />
                <p className="font-semibold">{j.t}</p>
                <p className="text-sm text-mut">{j.s}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </Section>
  )
}
