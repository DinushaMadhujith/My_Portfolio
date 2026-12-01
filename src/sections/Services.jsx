import * as I from 'lucide-react'
import Section, { Reveal } from '../components/Section'
import { services } from '../data/content'
export default function Services(){
 return(<Section id="services" eyebrow="08 — Services" title="What I can do."><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{services.map(([t,ic,d],i)=>{const C=I[ic]||I.Code;return(
  <Reveal key={t} delay={i*.05}><div className="card h-full p-6"><C className="text-brand" size={26}/><h3 className="mt-4 font-semibold">{t}</h3><p className="mt-2 text-sm text-mut">{d}</p></div></Reveal>)})}</div></Section>)
}
