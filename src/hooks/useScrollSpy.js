import { useEffect, useState } from 'react'
export default function useScrollSpy(ids){
 const [a,setA]=useState('')
 useEffect(()=>{const o=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&setA(e.target.id)),{rootMargin:'-45% 0px -50% 0px'})
  ids.forEach(i=>{const el=document.getElementById(i.toLowerCase());el&&o.observe(el)});return()=>o.disconnect()},[])
 return a
}
