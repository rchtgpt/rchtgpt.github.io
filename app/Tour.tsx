"use client"
import { useLayoutEffect, useRef } from "react"

import { Portrait } from "./Portrait"
import {track} from "./Analytics"

function LittleRachit(){
  return <g stroke="#201f1c" strokeWidth="2.3" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <g className="legs" onAnimationIteration={e=>{
      if(e.animationName==="walk")track("walker-step","Tiny Rachit · one step")
    }}>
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

const sections=["projects","about","books","outro"]
const clamp=(n:number,limit:number)=>Math.min(limit,Math.max(0,n))

export default function Tour(){
  const tour=useRef<HTMLDivElement>(null)
  useLayoutEffect(()=>{
    const root=tour.current!, main=root.parentElement!
    const actor=root.querySelector<SVGSVGElement>(".walker")!
    const paths=Array.from(root.querySelectorAll<SVGPathElement>(".trail path"))
    const motion=matchMedia("(prefers-reduced-motion: reduce)")
    let size=1,walkSize=1,narrow=false,frame=0,previous=0,position=0
    let beats:number[]=[],times:number[]=[],lengths:number[]=[],offsets:number[]=[]

    function updateTimes(){
      const max=Math.max(1,document.documentElement.scrollHeight-innerHeight)
      times=[0,...beats,max]
      for(let i=times.length-2;i>0;i--)times[i]=Math.min(times[i],times[i+1]*.92)
    }

    function measure(){
      const box=main.getBoundingClientRect(), w=box.width
      function point(id:string){
        const b=document.getElementById(id)!.getBoundingClientRect()
        return [b.left-box.left+b.width/2,b.top-box.top]
      }
      const [x,y]=point("period"), [finish,bottom]=point("roof")
      const tops=sections.map(id=>point(id)[1])
      narrow=innerWidth<=760
      size=Math.max(.44,Math.min(.92,document.getElementById("period")!.offsetHeight/24))
      const margin=document.getElementById("projects")!.getBoundingClientRect().left-box.left
      const rail=narrow?margin*.42:Math.max(48,w*.05), bend=narrow?margin*.08:rail*.56
      walkSize=narrow?Math.min(size,margin/76):size
      const first=tops[0]-(narrow?55:35)
      const range=document.createRange()
      const lines=Array.from(main.querySelectorAll(".intro p"),p=>{
        range.selectNodeContents(p)
        return range.getBoundingClientRect()
      })
      const right=Math.max(...lines.map(r=>r.right-box.left))
      const edge=Math.min(w+box.left-40*walkSize,Math.max(x+80*size,right+56*size))
      const above=lines[0].top-box.top, below=lines[lines.length-1].bottom-box.top
      let intro=`M${x} ${y} C${x+(edge-x)*.72} ${y+8} ${edge} ${above-36} ${edge} ${above+10}
        C${edge} ${below+68*size} ${edge} ${first} ${x*.7} ${first}`
      if(narrow){
        intro+=` c-80 0 -112 30 -80 30 c42 0 25 -50 -30 -45
          C${x*.24} ${first-10} ${rail} ${first-14} ${rail} ${tops[0]}`
      }else{
        intro+=` C${x*.45} ${first} ${rail} ${first-65*size} ${rail} ${tops[0]}`
      }
      const curves=[intro]
      let last=tops[0]
      for(let i=1;i<tops.length;i++){
        const top=tops[i]
        const next=top-(narrow?85:i===3?84:0), gap=next-last
        const line=`M${rail} ${last} c${-bend} ${gap*.3} ${bend*2} ${gap*.63} 0 ${gap}`
        if(narrow){
          // Swing into the 100px of whitespace above each heading, then
          // return to the margin before the next line of text.
          const k=Math.min(1.35,w/410)*[1,1,1.24,.85][i]
          curves.push(line+` c0 28 ${54*k} 52 ${97*k} 49
            c${57*k} -4 ${55*k} -34 ${27*k} -34
            c${-35*k} 0 ${-18*k} 53 ${-66*k} 53
            c${-36*k} 0 ${-58*k} 1 ${-58*k} 26`)
          last=next+94
        }else{
          curves.push(line+` c${-bend*1.5} 40 ${bend} 40 ${bend} 0 s${-bend*2} -10 ${-bend} 55`)
          last=next+55
        }
      }
      const rise=narrow?44:106*size
      curves.push(`M${rail} ${last} C${rail+24} ${last+(narrow?34:65)} ${finish-128*size} ${last-rise} ${finish} ${bottom}`)

      // Keep each SVG as small as its own curve. Completed sections never
      // need to be repainted as the next section is drawn.
      paths.forEach((path,i)=>path.setAttribute("d",curves[i]))
      const bounds=paths.map(path=>path.getBBox())
      lengths=paths.map(path=>path.getTotalLength())
      paths.forEach((path,i)=>{
        const {x,y,width,height}=bounds[i], svg=path.ownerSVGElement!
        svg.setAttribute("viewBox",`${x-2} ${y-2} ${width+4} ${height+4}`)
        Object.assign(svg.style,{left:x-2+"px",top:y-2+"px",width:width+4+"px",height:height+4+"px"})
        path.style.strokeDasharray=String(lengths[i])
      })
      offsets=[]
      // A collapsing phone toolbar changes innerHeight during a swipe.
      // Anchor the beats to the stable viewport and update only the finish.
      const height=root.querySelector<HTMLElement>(".tourHeight")!.offsetHeight||innerHeight
      beats=[height*(w>700 ? .58 : .52),...tops.slice(1).map(top=>top-height*.46)]
      updateTimes()
      position=motion.matches?0:clamp(scrollY,times[paths.length])
      paint()
    }

    function paint(){
      const max=times[paths.length]
      const scroll=motion.matches?0:position
      let active=0
      while(active<paths.length-1 && scroll>=times[active+1])active++
      const fraction=clamp((scroll-times[active])/(times[active+1]-times[active]),1)
      const distance=lengths[active]*fraction
      // Read geometry before modifying any stroke or transform styles.
      const p=paths[active].getPointAtLength(distance)
      for(let i=0;i<paths.length;i++){
        const offset=motion.matches||i<active?0:i===active?lengths[i]-distance:lengths[i]
        if(offset!==offsets[i]){
          paths[i].style.strokeDashoffset=String(offset)
          offsets[i]=offset
        }
      }
      const scale=size+(walkSize-size)*Math.min(1,active===0?distance/30:1,
        active===paths.length-1?offsets[active]/30:1)
      actor.style.transform=`translate3d(${p.x}px,${p.y}px,0) scale(${scale})`
      actor.classList.toggle("rest",(active===0&&distance<2)||scroll>=max*.999)
      actor.classList.toggle("wave",scroll>=max*.995)
    }

    function tick(now:number){
      const target=motion.matches?0:clamp(scrollY,times[paths.length])
      // Interpolate short bursts of touch events, without queuing animations
      // or letting the character fall far behind a fast flick.
      const dt=previous?now-previous:16
      const delta=target-position
      const lag=narrow?Math.min(Math.abs(delta)*Math.exp(-dt/28),48):0
      position=lag<.25?target:target-Math.sign(delta)*lag
      paint()
      if(position!==target||delta!==0){
        previous=now
        frame=requestAnimationFrame(tick)
      }else{
        previous=frame=0
        actor.classList.remove("moving")
      }
    }
    function scroll(){
      if(frame||motion.matches)return
      actor.classList.add("moving")
      frame=requestAnimationFrame(tick)
    }
    function resize(){
      updateTimes()
      scroll()
    }
    const observer=new ResizeObserver(measure)
    observer.observe(main)
    measure()
    addEventListener("resize",resize)
    addEventListener("scroll",scroll,{passive:true})
    motion.addEventListener("change",measure)
    return ()=>{
      observer.disconnect()
      removeEventListener("resize",resize)
      removeEventListener("scroll",scroll)
      motion.removeEventListener("change",measure)
      cancelAnimationFrame(frame)
    }
  },[])
  return <div ref={tour} className="tour" aria-hidden="true">
    <div className="tourHeight"/>
    {[...sections,"roof"].map(id=><svg className="trail" key={id}>
      <path stroke="#304ffd" strokeWidth="2" strokeLinecap="round" fill="none"/>
    </svg>)}
    <svg className="walker" viewBox="-42 -100 84 130" width="84" height="130"><LittleRachit/></svg>
  </div>
}
