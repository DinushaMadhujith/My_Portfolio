import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, BookOpen, Phone, ArrowRight, ChevronDown } from 'lucide-react'
import { profile } from '../data/profile'
import { heroBadges } from '../data/skills'
import TechIcon from '../components/TechIcon'
import portrait from '../assets/my-cutout.png'

export default function Hero() {
  const socials = [
    [Github, profile.github, 'GitHub', true],
    [Linkedin, profile.linkedin, 'LinkedIn', true],
    [BookOpen, profile.medium, 'Medium', true],
    [Mail, `mailto:${profile.email}`, 'Email', false],
    [Phone, `tel:${profile.phone}`, 'Phone', false]
  ]

  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden px-5 pb-16 pt-24 lg:py-16">
      <div className="grid-bg absolute inset-0" />
      <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-brand/25 blur-[120px]" />
      <div className="absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-azure/20 blur-[120px]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7"
        >
          <span className="inline-block rounded-full border border-brand/40 bg-brand/10 px-4 py-1.5 font-mono text-[11px] tracking-[.2em] text-brand">
            SOFTWARE ENGINEER · TEAM PROJECT LEAD
          </span>
          <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl">
            Building <span className="grad">Digital Solutions</span> That Make an{' '}
            <span className="grad">Impact.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-mut">
            I'm a Software Engineer and Team Project Lead passionate about building scalable applications, solving complex business problems, and turning ideas into impactful digital products.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="btn bg-gradient-to-r from-brand to-azure text-white shadow-lg shadow-brand/30"
            >
              View My Projects <ArrowRight size={16} />
            </a>
            <a href="#contact" className="btn border border-fg/20 hover:bg-fg/5">
              Let's Connect
            </a>
          </div>
          <div className="mt-8 flex flex-wrap gap-3 text-mut">
            {socials.map(([Icon, href, label, ext]) => (
              <a
                key={label}
                href={href}
                target={ext ? '_blank' : undefined}
                rel={ext ? 'noreferrer' : undefined}
                aria-label={label}
                className="rounded-full border border-fg/10 p-3 transition hover:border-brand hover:text-fg"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative mx-auto flex w-full max-w-[380px] flex-col items-center lg:col-span-5 lg:max-w-[420px]"
        >
          <div className="pointer-events-none absolute inset-x-4 top-6 bottom-24 rounded-full bg-gradient-to-tr from-brand/35 via-azure/25 to-cyan2/30 blur-3xl" />

          <div className="relative w-full">
            <div className="relative mx-auto flex w-full justify-center pt-2">
              <img
                src={portrait}
                alt={profile.name}
                className="max-h-[400px] w-auto object-contain drop-shadow-[0_18px_36px_rgba(15,23,42,0.55)] sm:max-h-[430px]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-bg via-bg/70 to-transparent" />
            </div>

            <div className="relative z-10 -mt-4 flex items-center justify-between rounded-2xl border border-fg/15 bg-bg/85 px-4 py-3 shadow-lg backdrop-blur-md">
              <div>
                <p className="font-display text-sm font-bold text-fg">{profile.name}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/15 px-2.5 py-1 font-mono text-[10px] text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Available
              </span>
            </div>
          </div>

          <div className="relative z-10 mt-3 grid w-full grid-cols-3 gap-2">
            {heroBadges.map(b => (
              <div
                key={b}
                className="flex items-center justify-center gap-2 rounded-xl border border-fg/10 bg-fg/[0.05] px-2.5 py-2 text-xs font-medium text-fg backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:border-brand/50"
              >
                <TechIcon name={b} size={15} />
                <span className="truncate">{b}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <a href="#about" aria-label="Scroll down" className="absolute bottom-6 left-1/2 -translate-x-1/2 text-mut">
        <ChevronDown className="animate-bounce" />
      </a>
    </section>
  )
}
