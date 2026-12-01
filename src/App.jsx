import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import useTheme from './hooks/useTheme'
import Navbar from './layouts/Navbar'
import Footer from './layouts/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Experience from './sections/Experience'
import Leadership from './sections/Leadership'
import Education from './sections/Education'
import GitHubActivity from './sections/GitHubActivity'
import Services from './sections/Services'
import Contact from './sections/Contact'
export default function App(){
 const [dark,toggle]=useTheme(),[top,setTop]=useState(false)
 useEffect(()=>{const f=()=>setTop(scrollY>600);addEventListener('scroll',f);return()=>removeEventListener('scroll',f)},[])
 return(<><Navbar dark={dark} toggle={toggle}/><main><Hero/><About/><Skills/><Projects/><Experience/><Leadership/><Education/><GitHubActivity/><Services/><Contact/></main><Footer/>
  {top&&<a href="#top" aria-label="Back to top" className="fixed bottom-6 right-6 grid h-11 w-11 place-items-center rounded-full bg-brand text-white shadow-lg"><ArrowUp size={18}/></a>}</>)
}
