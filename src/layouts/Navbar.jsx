import { useEffect, useState } from 'react'
import { Menu, X, Sun, Moon } from 'lucide-react'
import { nav } from '../data/profile'
import useScrollSpy from '../hooks/useScrollSpy'
export default function Navbar({dark,toggle}){
 const [sc,setSc]=useState(false),[open,setOpen]=useState(false),act=useScrollSpy(nav)
 useEffect(()=>{const f=()=>setSc(scrollY>20);f();addEventListener('scroll',f);return()=>removeEventListener('scroll',f)},[])
 return(<header className={`fixed inset-x-0 top-0 z-50 transition ${sc||open?'bg-bg/70 backdrop-blur-xl border-b border-fg/10':''}`}>
  <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5" aria-label="Main">
   <a href="#top" className="whitespace-nowrap font-display font-bold">Dinusha Madhujith<span className="text-brand">.</span></a>
   <ul className="hidden gap-7 md:flex">{nav.map(n=><li key={n}><a href={`#${n.toLowerCase()}`} className={`text-sm transition hover:text-fg ${act===n.toLowerCase()?'text-brand':'text-mut'}`}>{n}</a></li>)}</ul>
   <div className="flex items-center gap-2"><button onClick={toggle} aria-label="Toggle theme" className="rounded-full p-2 hover:bg-fg/10">{dark?<Sun size={18}/>:<Moon size={18}/>}</button>
    <button className="rounded-full p-2 md:hidden" onClick={()=>setOpen(!open)} aria-label="Menu" aria-expanded={open}>{open?<X/>:<Menu/>}</button></div></nav>
  {open&&<ul className="space-y-1 px-5 pb-4 md:hidden">{nav.map(n=><li key={n}><a onClick={()=>setOpen(false)} href={`#${n.toLowerCase()}`} className="block py-2 text-mut">{n}</a></li>)}</ul>}</header>)
}
