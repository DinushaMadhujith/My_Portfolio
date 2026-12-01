import Section, { Reveal } from '../components/Section'
import { leadership } from '../data/content'
export default function Leadership(){
 return(<Section id="leadership" eyebrow="05 — Leadership" title="Beyond Writing Code">
  <div className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-3"><div className="absolute left-1/2 top-0 hidden h-full w-px bg-gradient-to-b from-brand/0 via-brand/40 to-brand/0 lg:block"/>
   {leadership.map((l,i)=><Reveal key={l} delay={i*.06}><div className="card relative flex items-center gap-4 p-5"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand to-azure font-mono text-xs text-white">{String(i+1).padStart(2,'0')}</span><span className="text-sm font-medium">{l}</span></div></Reveal>)}</div></Section>)
}
