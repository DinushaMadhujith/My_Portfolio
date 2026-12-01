import Section, { Reveal } from '../components/Section'
import { experience as e } from '../data/content'
export default function Experience(){
 return(<Section id="experience" eyebrow="04 — Experience" title="Where I've made an impact.">
  <div className="relative border-l border-fg/15 pl-8"><i className="absolute -left-[7px] top-2 h-3.5 w-3.5 rounded-full bg-brand ring-4 ring-brand/20"/>
   <Reveal><h3 className="font-display text-2xl font-bold">{e.title}</h3><p className="text-brand">{e.org}</p><p className="text-sm text-mut">{e.project}</p>
    <ul className="mt-6 grid gap-3 sm:grid-cols-2">{e.items.map(i=><li key={i} className="card px-4 py-3 text-sm">{i}</li>)}</ul></Reveal></div></Section>)
}
