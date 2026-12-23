"use client"
import { useLayoutEffect, useRef } from "react"

import { Portrait } from "./Portrait"

function LittleRachit(){
  return <g stroke="#201f1c" strokeWidth="2.3" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <g className="legs">
      {[-1,1].map(n=><g key={n} transform={'scale('+n+' 1)'}>
        <path strokeWidth="6" d="M5 -22 Q7 -15 8 -5"/>
        <path fill="white" d="M5 -7 Q13 -9 17 -3 L17 0 H5Z"/>
      </g>)}
    </g>
    <g className="body">
      <path fill="#201f1c" d="M-9 -44 Q-16 -44 -19 -31 L-12 -29 L-12 -20 Q0 -17 12 -20 L12 -30 L19 -32 Q16 -44 8 -44Z"/>
      <path stroke="white" strokeWidth="1.4" d="M4 -36h5m-2.5 -2.5v5"/>
      <path d="M-16 -30 Q-20 -20 -14 -17"/>
      <g className="arm">
        <path d="M17 -32 Q20 -23 27 -27"/>
        <path fill="#345aff" d="M20 -15 L32 -43 L37 -41 L24 -13 L19 -9Z"/>
        <circle cx="26" cy="-26" r="3.6" fill="#fff9ef"/>
      </g>
      <g className="head"><Portrait/></g>
    </g>
  </g>
}

export default function Tour(){
  const svg=useRef<SVGSVGElement>(null)
  useLayoutEffect(()=>{
    const root=svg.current!, main=root.parentElement!
    const path=root.querySelector('path')!, actor=root.querySelector('g')!
    const motion=matchMedia('(prefers-reduced-motion: reduce)')
    let length=0, walkSize=1, size=1, frame=0, idle=0
    let stops:number[]=[]
    // Use measured anchors so wrapping, resizing and font loading keep the route aligned.
    function measure(){
      const box=main.getBoundingClientRect(), w=box.width
      function point(id:string){
        const b=document.getElementById(id)!.getBoundingClientRect()
        return [b.left-box.left+b.width/2,b.top-box.top]
      }
      const [x,y]=point("period"), [finish,bottom]=point("roof")
      const narrow=innerWidth<=760
      size=Math.max(.44,Math.min(.92,document.getElementById("period")!.offsetHeight/24))
      // Fit the walking pose inside the regular phone margins.
      const margin=document.getElementById("projects")!.getBoundingClientRect().left-box.left
      const rail=narrow?margin*.42:Math.max(48,w*.05), bend=narrow?margin*.08:rail*.56
      walkSize=narrow?Math.min(size,margin/76):size
      const first=point("projects")[1]-35
      // Clear the actual lines of text, including when the intro wraps on a phone.
      const range=document.createRange()
      const lines=Array.from(main.querySelectorAll(".intro p"),p=>{
        range.selectNodeContents(p)
        return range.getBoundingClientRect()
      })
      const right=Math.max(...lines.map(r=>r.right-box.left))
      const edge=Math.min(w+box.left-40*walkSize,Math.max(x+80*size,right+56*size))
      const above=lines[0].top-box.top, below=lines[lines.length-1].bottom-box.top
      let d=`M${x} ${y} C${x+(edge-x)*.72} ${y+8} ${edge} ${above-36} ${edge} ${above+10}`
      d+=` C${edge} ${below+68*size} ${edge} ${first} ${x*.7} ${first}`
      d+=' C'+x*.45+' '+first+' '+rail+' '+(first-65*size)+' '+rail+' '+(first+35)
      path.setAttribute('d',d)
      stops=[path.getTotalLength()]
      let last=first+35
      for(const id of ['about','books','outro']){
        const next=point(id)[1]-(id==="outro"?84:0), gap=next-last
        d+=' c'+(-bend)+' '+gap*.3+' '+(bend*2)+' '+gap*.63+' 0 '+gap
        d+=' c'+(-bend*1.5)+' 40 '+bend+' 40 '+bend+' 0 s'+(-bend*2)+' -10 '+(-bend)+' 55'
        last=next+55
        path.setAttribute("d",d)
        stops.push(path.getTotalLength())
      }
      // Cross above the skyline, then land on the rooftop.
      d+=` C${rail+24} ${last+65} ${finish-128*size} ${last-106*size} ${finish} ${bottom}`
      path.setAttribute('d',d)
      length=path.getTotalLength()
      path.style.strokeDasharray=String(length)
      paint()
    }
    function paint(){
      frame=0
      const max=Math.max(1,document.documentElement.scrollHeight-innerHeight)
      const progress=Math.min(1,Math.max(0,scrollY/max))
      // Follow the viewport vertically, with a dedicated beat for the opening jump.
      const launch=Math.max(1,Math.min(max*.34,root.getBoundingClientRect().width>700?innerHeight*.58:innerHeight*.52))
      const times=[0,launch,...['about','books','outro'].map(id=>document.getElementById(id)!.offsetTop-innerHeight*.46),max]
      const distances=[0,...stops,length]
      for(let i=times.length-2;i>0;i--) times[i]=Math.min(times[i],times[i+1]*.92)
      let distance=0
      for(let i=1;i<times.length;i++){
        const fraction=Math.min(1,Math.max(0,(scrollY-times[i-1])/(times[i]-times[i-1])))
        distance+=fraction*(distances[i]-distances[i-1])
      }
      if(motion.matches)distance=0
      const p=path.getPointAtLength(distance)
      path.style.strokeDashoffset=String(motion.matches?0:length-distance)
      const scale=size+(walkSize-size)*Math.min(1,distance/30,(length-distance)/30)
      actor.setAttribute('transform','translate('+p.x+' '+p.y+') scale('+scale+')')
      root.classList.toggle('rest',distance<2||progress>=.999)
      root.classList.toggle('wave',progress>=.995&&!motion.matches)
    }
    function scroll(){
      if(!frame)frame=requestAnimationFrame(paint)
      root.classList.add('moving')
      clearTimeout(idle)
      idle=window.setTimeout(()=>root.classList.remove('moving'),140)
    }
    const observer=new ResizeObserver(measure)
    observer.observe(main)
    measure()
    addEventListener('scroll',scroll,{passive:true})
    motion.addEventListener('change',measure)
    return ()=>{observer.disconnect();removeEventListener('scroll',scroll);motion.removeEventListener('change',measure);cancelAnimationFrame(frame);clearTimeout(idle)}
  },[])
  return <svg ref={svg} className="tour" aria-hidden="true">
    <path stroke="#304ffd" strokeWidth="2" strokeLinecap="round" fill="none"/>
    <g><LittleRachit/></g>
  </svg>
}
