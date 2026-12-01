import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Github,
  ExternalLink,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  X,
  Smartphone,
  Monitor,
  Layers
} from 'lucide-react'
import Section, { Reveal } from '../components/Section'
import TechIcon from '../components/TechIcon'
import { projects } from '../data/projects'

const Tags = ({ t }) =>
  t.map(x => (
    <span
      key={x}
      className="inline-flex items-center gap-1.5 rounded-md bg-fg/5 px-2.5 py-1 font-mono text-[11px] text-mut"
    >
      <TechIcon name={x} size={13} />
      {x}
    </span>
  ))

function ShowcasePills({ screens, activeIndex, onSelect, accentClass }) {
  return (
    <div className="relative z-10 flex flex-wrap justify-center gap-1.5">
      {screens.map((s, idx) => (
        <button
          key={s.tag}
          type="button"
          onClick={() => onSelect(idx)}
          className={`rounded-full px-2.5 py-1 font-mono text-[11px] transition ${
            idx === activeIndex
              ? `${accentClass} font-medium shadow-sm`
              : 'border border-fg/10 bg-bg/50 text-mut hover:text-fg'
          }`}
        >
          {s.tag}
        </button>
      ))}
    </div>
  )
}

function PhoneShowcase({ screens, label, activeIndex, onSelect, onOpenModal }) {
  const prevIdx = (activeIndex - 1 + screens.length) % screens.length
  const nextIdx = (activeIndex + 1) % screens.length
  const active = screens[activeIndex]

  return (
    <div className="relative flex flex-col items-center justify-between overflow-hidden bg-gradient-to-br from-emerald-500/20 via-teal-500/10 to-brand/20 p-6 lg:col-span-2">
      <div className="grid-bg absolute inset-0" />
      <div className="relative z-10 flex w-full items-center justify-between text-xs text-mut">
        <span className="inline-flex items-center gap-1.5 font-mono uppercase tracking-wider text-emerald-400">
          <Smartphone size={13} /> {label || 'Flutter UI Showcase'}
        </span>
        <button
          type="button"
          onClick={onOpenModal}
          className="inline-flex items-center gap-1 rounded-full border border-fg/15 bg-bg/60 px-2.5 py-1 font-mono text-[11px] text-fg backdrop-blur transition hover:border-emerald-400/60 hover:text-emerald-300"
        >
          <Maximize2 size={11} /> {screens.length} Screens
        </button>
      </div>

      <div
        role="button"
        tabIndex={0}
        onClick={onOpenModal}
        onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onOpenModal())}
        aria-label={`Inspect ${active.title} UI screen`}
        className="group relative z-10 my-5 flex h-72 w-full cursor-pointer items-center justify-center focus-visible:outline-none"
      >
        <img
          src={screens[prevIdx].src}
          alt={screens[prevIdx].title}
          className="pointer-events-none absolute left-1/2 h-56 w-28 -translate-x-[108%] -rotate-6 rounded-[1.25rem] border border-white/10 object-cover object-top opacity-45 shadow-xl transition duration-300 group-hover:-translate-x-[114%] group-hover:opacity-65"
        />
        <img
          src={screens[nextIdx].src}
          alt={screens[nextIdx].title}
          className="pointer-events-none absolute left-1/2 h-56 w-28 translate-x-[8%] rotate-6 rounded-[1.25rem] border border-white/10 object-cover object-top opacity-45 shadow-xl transition duration-300 group-hover:translate-x-[14%] group-hover:opacity-65"
        />
        <div className="relative z-20 rounded-[1.6rem] border-2 border-emerald-400/40 bg-black p-1 shadow-[0_20px_50px_rgba(16,185,129,0.25)] transition duration-300 group-hover:scale-[1.03] group-hover:border-emerald-400/80">
          <img
            src={active.src}
            alt={active.title}
            className="h-64 w-32 rounded-[1.3rem] object-cover object-top"
          />
          <span className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/75 px-3 py-1 font-mono text-[10px] text-emerald-300 opacity-0 backdrop-blur transition group-hover:opacity-100">
            Click to expand
          </span>
        </div>
      </div>

      <ShowcasePills
        screens={screens}
        activeIndex={activeIndex}
        onSelect={onSelect}
        accentClass="bg-emerald-500 text-slate-950"
      />
    </div>
  )
}

function DesktopShowcase({ screens, label, activeIndex, onSelect, onOpenModal }) {
  const active = screens[activeIndex]

  return (
    <div className="relative flex flex-col items-center justify-between overflow-hidden bg-gradient-to-br from-brand/20 via-azure/15 to-cyan2/15 p-6 lg:col-span-2">
      <div className="grid-bg absolute inset-0" />
      <div className="relative z-10 flex w-full items-center justify-between text-xs text-mut">
        <span className="inline-flex items-center gap-1.5 font-mono uppercase tracking-wider text-cyan2">
          <Monitor size={13} /> {label || 'Enterprise UI Showcase'}
        </span>
        <button
          type="button"
          onClick={onOpenModal}
          className="inline-flex items-center gap-1 rounded-full border border-fg/15 bg-bg/60 px-2.5 py-1 font-mono text-[11px] text-fg backdrop-blur transition hover:border-brand/60 hover:text-cyan2"
        >
          <Maximize2 size={11} /> {screens.length} Screens
        </button>
      </div>

      <div
        role="button"
        tabIndex={0}
        onClick={onOpenModal}
        onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onOpenModal())}
        aria-label={`Inspect ${active.title} UI screen`}
        className="group relative z-10 my-5 w-full cursor-pointer focus-visible:outline-none"
      >
        <div className="overflow-hidden rounded-xl border border-brand/35 bg-[#070b14] shadow-[0_20px_50px_rgba(59,130,246,0.22)] transition duration-300 group-hover:scale-[1.02] group-hover:border-cyan2/60">
          <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-3 py-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-rose-400/80" />
              <span className="h-2 w-2 rounded-full bg-amber-400/80" />
              <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
            </div>
            <span className="truncate px-2 font-mono text-[10px] text-mut">{active.title}</span>
            <span className="font-mono text-[10px] text-cyan2 opacity-0 transition group-hover:opacity-100">
              Expand
            </span>
          </div>
          <div className="relative h-56 w-full overflow-hidden bg-slate-950">
            <img
              src={active.src}
              alt={active.title}
              className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.02]"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/70 to-transparent" />
            <span className="pointer-events-none absolute bottom-2.5 left-1/2 -translate-x-1/2 rounded-full bg-black/75 px-3 py-1 font-mono text-[10px] text-cyan2 opacity-0 backdrop-blur transition group-hover:opacity-100">
              Click to inspect full screen
            </span>
          </div>
        </div>
      </div>

      <ShowcasePills
        screens={screens}
        activeIndex={activeIndex}
        onSelect={onSelect}
        accentClass="bg-brand text-white"
      />
    </div>
  )
}

function BoardShowcase({ screens, label, activeIndex, onSelect, onOpenModal }) {
  const active = screens[activeIndex]

  return (
    <div className="relative flex flex-col items-center justify-between overflow-hidden bg-gradient-to-br from-amber-500/15 via-azure/15 to-brand/20 p-6 lg:col-span-2">
      <div className="grid-bg absolute inset-0" />
      <div className="relative z-10 flex w-full items-center justify-between text-xs text-mut">
        <span className="inline-flex items-center gap-1.5 font-mono uppercase tracking-wider text-amber-300">
          <Layers size={13} /> {label || 'UI/UX Design Board'}
        </span>
        <button
          type="button"
          onClick={onOpenModal}
          className="inline-flex items-center gap-1 rounded-full border border-fg/15 bg-bg/60 px-2.5 py-1 font-mono text-[11px] text-fg backdrop-blur transition hover:border-amber-400/60 hover:text-amber-300"
        >
          <Maximize2 size={11} /> Inspect UI
        </button>
      </div>

      <div
        role="button"
        tabIndex={0}
        onClick={onOpenModal}
        onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onOpenModal())}
        aria-label={`Inspect ${active.title}`}
        className="group relative z-10 my-5 flex w-full cursor-pointer items-center justify-center focus-visible:outline-none"
      >
        <div className="relative overflow-hidden rounded-xl border border-amber-400/35 bg-[#070b14] p-1.5 shadow-[0_20px_50px_rgba(245,158,11,0.18)] transition duration-300 group-hover:scale-[1.02] group-hover:border-amber-400/75">
          <img
            src={active.src}
            alt={active.title}
            className="max-h-64 w-auto rounded-lg object-contain"
          />
          <span className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/75 px-3 py-1 font-mono text-[10px] text-amber-300 opacity-0 backdrop-blur transition group-hover:opacity-100">
            Click to zoom UI suite
          </span>
        </div>
      </div>

      {screens.length > 1 ? (
        <ShowcasePills
          screens={screens}
          activeIndex={activeIndex}
          onSelect={onSelect}
          accentClass="bg-amber-400 text-slate-950"
        />
      ) : (
        <p className="relative z-10 font-mono text-[11px] text-mut">5-Screen Interactive UI Suite</p>
      )}
    </div>
  )
}

function ScreenModal({ project, index, onClose, onChange }) {
  const screens = project?.screens || []
  const current = screens[index]
  const isDesktop = project?.screenType === 'desktop'
  const isBoard = project?.screenType === 'board' || current?.kind === 'board'
  const hasMultiple = screens.length > 1

  useEffect(() => {
    if (!project) return
    const onKey = e => {
      if (e.key === 'Escape') onClose()
      if (hasMultiple && e.key === 'ArrowLeft') onChange((index - 1 + screens.length) % screens.length)
      if (hasMultiple && e.key === 'ArrowRight') onChange((index + 1) % screens.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [project, index, screens.length, hasMultiple, onClose, onChange])

  if (!project || !current) return null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.name} UI gallery`}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.2 }}
        onClick={e => e.stopPropagation()}
        className={`relative flex max-h-[92vh] w-full flex-col overflow-hidden rounded-2xl border border-white/15 bg-bg shadow-2xl ${
          isDesktop || isBoard ? 'max-w-5xl' : 'max-w-4xl'
        }`}
      >
        <div className="flex items-center justify-between border-b border-fg/10 px-5 py-3.5">
          <div>
            <p
              className={`font-mono text-[11px] uppercase tracking-widest ${
                isBoard ? 'text-amber-300' : isDesktop ? 'text-cyan2' : 'text-emerald-400'
              }`}
            >
              {project.category} {hasMultiple ? `· ${index + 1} / ${screens.length}` : ''}
            </p>
            <h4 className="font-display text-lg font-bold">{current.title}</h4>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close gallery"
            className="rounded-full p-2 text-mut transition hover:bg-fg/10 hover:text-fg"
          >
            <X size={18} />
          </button>
        </div>

        <div className="grid flex-1 gap-6 overflow-y-auto p-6 md:grid-cols-5 md:items-center">
          <div className="relative flex items-center justify-center md:col-span-3">
            {hasMultiple && (
              <button
                type="button"
                onClick={() => onChange((index - 1 + screens.length) % screens.length)}
                aria-label="Previous screen"
                className="absolute left-2 z-10 rounded-full border border-fg/15 bg-bg/85 p-2 text-fg backdrop-blur transition hover:border-brand"
              >
                <ChevronLeft size={18} />
              </button>
            )}

            {isBoard ? (
              <div className="overflow-hidden rounded-2xl border border-amber-400/35 bg-[#070b14] p-2 shadow-[0_24px_60px_rgba(245,158,11,0.18)]">
                <img
                  src={current.src}
                  alt={current.title}
                  className="max-h-[70vh] w-auto rounded-xl object-contain"
                />
              </div>
            ) : isDesktop ? (
              <div className="w-full overflow-hidden rounded-xl border border-brand/35 bg-[#070b14] shadow-[0_24px_60px_rgba(59,130,246,0.22)]">
                <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-3.5 py-2">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  </div>
                  <span className="font-mono text-[11px] text-mut">{current.title}</span>
                  <span className="font-mono text-[10px] text-cyan2">Scrollable</span>
                </div>
                <div className="max-h-[62vh] overflow-y-auto bg-slate-950">
                  <img
                    src={current.src}
                    alt={current.title}
                    className="h-auto w-full object-contain"
                  />
                </div>
              </div>
            ) : current.scroll ? (
              <div className="rounded-[2rem] border-2 border-emerald-400/40 bg-black p-1.5 shadow-[0_24px_60px_rgba(16,185,129,0.2)]">
                <div className="max-h-[62vh] w-[260px] overflow-y-auto rounded-[1.6rem] bg-slate-950 sm:w-[290px]">
                  <img
                    src={current.src}
                    alt={current.title}
                    className="h-auto w-full object-contain"
                  />
                </div>
              </div>
            ) : (
              <div className="rounded-[2rem] border-2 border-emerald-400/40 bg-black p-1.5 shadow-[0_24px_60px_rgba(16,185,129,0.2)]">
                <img
                  src={current.src}
                  alt={current.title}
                  className="max-h-[60vh] w-auto rounded-[1.6rem] object-contain"
                />
              </div>
            )}

            {hasMultiple && (
              <button
                type="button"
                onClick={() => onChange((index + 1) % screens.length)}
                aria-label="Next screen"
                className="absolute right-2 z-10 rounded-full border border-fg/15 bg-bg/85 p-2 text-fg backdrop-blur transition hover:border-brand"
              >
                <ChevronRight size={18} />
              </button>
            )}
          </div>

          <div className="flex flex-col justify-between gap-5 md:col-span-2">
            <div>
              <span
                className={`inline-block rounded-full px-3 py-1 font-mono text-xs ${
                  isBoard
                    ? 'bg-amber-400/15 text-amber-300'
                    : isDesktop
                      ? 'bg-brand/15 text-cyan2'
                      : 'bg-emerald-500/15 text-emerald-400'
                }`}
              >
                {current.tag}
              </span>
              <h5 className="mt-3 font-display text-xl font-bold">{current.title}</h5>
              <p className="mt-2 text-sm leading-relaxed text-mut">{current.caption}</p>
            </div>

            {hasMultiple ? (
              <div>
                <p className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-mut">
                  All UI Screens
                </p>
                <div className={`grid gap-2 ${screens.length <= 3 ? 'grid-cols-3' : 'grid-cols-5'}`}>
                  {screens.map((s, idx) => (
                    <button
                      key={s.tag}
                      type="button"
                      onClick={() => onChange(idx)}
                      aria-label={s.title}
                      className={`overflow-hidden rounded-lg border-2 transition ${
                        idx === index
                          ? isDesktop
                            ? 'scale-105 border-cyan2'
                            : 'scale-105 border-emerald-400'
                          : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={s.src}
                        alt={s.title}
                        className="h-16 w-full object-cover object-top"
                      />
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div>
                <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-mut">
                  Design Highlights
                </p>
                <ul className="space-y-1.5 text-xs text-mut">
                  {project.features.map(f => (
                    <li key={f}>▸ {f}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Projects() {
  const featured = projects.filter(p => p.featured)
  const rest = projects.filter(p => !p.featured)
  const [activeScreens, setActiveScreens] = useState({})
  const [modalState, setModalState] = useState(null)

  const getActiveIdx = name => activeScreens[name] ?? 0
  const setActiveIdx = (name, idx) => setActiveScreens(prev => ({ ...prev, [name]: idx }))

  return (
    <Section id="projects" eyebrow="03 — Projects" title="Featured work.">
      <div className="space-y-6">
        {featured.map((item, idx) => {
          const hasScreens = item.screens?.length > 0
          const isDesktop = item.screenType === 'desktop'
          const isBoard = item.screenType === 'board'
          const activeIdx = getActiveIdx(item.name)

          return (
            <Reveal key={item.name} delay={idx * 0.06}>
              <article className="card grid overflow-hidden lg:grid-cols-5">
                {hasScreens ? (
                  isBoard ? (
                    <BoardShowcase
                      screens={item.screens}
                      label={item.screenLabel}
                      activeIndex={activeIdx}
                      onSelect={i => setActiveIdx(item.name, i)}
                      onOpenModal={() => setModalState({ project: item, index: activeIdx })}
                    />
                  ) : isDesktop ? (
                    <DesktopShowcase
                      screens={item.screens}
                      label={item.screenLabel}
                      activeIndex={activeIdx}
                      onSelect={i => setActiveIdx(item.name, i)}
                      onOpenModal={() => setModalState({ project: item, index: activeIdx })}
                    />
                  ) : (
                    <PhoneShowcase
                      screens={item.screens}
                      label={item.screenLabel}
                      activeIndex={activeIdx}
                      onSelect={i => setActiveIdx(item.name, i)}
                      onOpenModal={() => setModalState({ project: item, index: activeIdx })}
                    />
                  )
                ) : (
                  <div className="relative flex min-h-56 items-center justify-center bg-gradient-to-br from-brand/30 via-azure/20 to-cyan2/20 p-8 lg:col-span-2">
                    <div className="grid-bg absolute inset-0" />
                    <div className="relative text-center">
                      <p className="font-display text-6xl font-bold grad">{item.name.slice(0, 3)}</p>
                    </div>
                  </div>
                )}

                <div className="p-8 lg:col-span-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-mono text-xs uppercase tracking-widest text-brand">
                      {item.category} · Featured
                    </p>
                    {hasScreens && (
                      <button
                        type="button"
                        onClick={() => setModalState({ project: item, index: activeIdx })}
                        className={`inline-flex items-center gap-1.5 font-mono text-xs transition ${
                          isBoard
                            ? 'text-amber-300 hover:text-amber-200'
                            : isDesktop
                              ? 'text-cyan2 hover:text-brand'
                              : 'text-emerald-400 hover:text-emerald-300'
                        }`}
                      >
                        <Maximize2 size={13} /> View UI Gallery
                      </button>
                    )}
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold">{item.name}</h3>
                  <p className="mt-3 text-mut">{item.desc}</p>
                  <p className="mt-3 text-sm">
                    <b>Role:</b> {item.role}
                  </p>
                  <ul className="mt-4 grid gap-1.5 text-sm text-mut sm:grid-cols-2">
                    {item.features.map(f => (
                      <li key={f}>▸ {f}</li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-2">
                    <Tags t={item.tech} />
                  </div>
                </div>
              </article>
            </Reveal>
          )
        })}
      </div>

      {rest.length > 0 && (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((p, i) => (
            <Reveal key={p.category} delay={i * 0.05}>
              <article className="card h-full border-dashed p-6">
                <p className="font-mono text-xs uppercase tracking-widest text-brand">{p.category}</p>
                <h3 className="mt-2 font-semibold">{p.name}</h3>
                <p className="mt-2 text-sm text-mut">{p.desc}</p>
                <div className="mt-4 flex gap-3 text-mut">
                  {p.github && (
                    <a href={p.github} aria-label="GitHub">
                      <Github size={16} />
                    </a>
                  )}
                  {p.demo && (
                    <a href={p.demo} aria-label="Live demo">
                      <ExternalLink size={16} />
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      )}

      <AnimatePresence>
        {modalState && (
          <ScreenModal
            project={modalState.project}
            index={modalState.index}
            onClose={() => setModalState(null)}
            onChange={newIdx => {
              setActiveIdx(modalState.project.name, newIdx)
              setModalState(prev => (prev ? { ...prev, index: newIdx } : null))
            }}
          />
        )}
      </AnimatePresence>
    </Section>
  )
}
