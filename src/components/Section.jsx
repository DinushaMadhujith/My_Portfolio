import { motion } from 'framer-motion'
export const Reveal=({children,delay=0,className=''})=>(<motion.div className={className} initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:'-60px'}} transition={{duration:.6,delay}}>{children}</motion.div>)
export default function Section({id,eyebrow,title,children}){
 return(<section id={id} className="relative mx-auto max-w-6xl scroll-mt-20 px-5 py-24"><Reveal>
  <p className="mb-3 font-mono text-xs uppercase tracking-[.25em] text-brand">{eyebrow}</p>
  <h2 className="mb-12 max-w-3xl font-display text-4xl font-bold tracking-tight md:text-5xl">{title}</h2></Reveal>{children}</section>)
}
