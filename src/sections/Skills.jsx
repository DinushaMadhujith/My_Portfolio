import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Section from '../components/Section'
import TechIcon from '../components/TechIcon'
import { skills } from '../data/skills'

export default function Skills() {
  const cats = ['All', ...Object.keys(skills)]
  const [f, setF] = useState('All')
  const list = Object.entries(skills)
    .flatMap(([c, a]) => a.map(n => ({ n, c })))
    .filter(s => f === 'All' || s.c === f)

  return (
    <Section id="skills" eyebrow="02 — Skills" title="A toolkit for shipping full-stack products.">
      <div className="mb-8 flex flex-wrap gap-2" role="tablist">
        {cats.map(c => (
          <button
            key={c}
            role="tab"
            aria-selected={f === c}
            onClick={() => setF(c)}
            className={`rounded-full border px-4 py-2 text-sm transition ${
              f === c ? 'border-brand bg-brand/15 text-fg' : 'border-fg/10 text-mut hover:text-fg'
            }`}
          >
            {c}
          </button>
        ))}
      </div>
      <motion.div layout className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        <AnimatePresence>
          {list.map(s => (
            <motion.div
              layout
              key={s.n}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="card flex items-center gap-3.5 p-4 sm:p-5"
            >
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-fg/10 bg-fg/[0.04]">
                <TechIcon name={s.n} size={22} />
              </div>
              <div className="min-w-0">
                <p className="truncate font-medium">{s.n}</p>
                <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-mut">{s.c}</p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </Section>
  )
}
