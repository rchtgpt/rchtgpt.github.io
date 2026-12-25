"use client"

import {useEffect,useState} from "react"
import {Footprints} from "lucide-react"

const url=process.env.NEXT_PUBLIC_SUPABASE_URL
const key=process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
const nyDate=new Intl.DateTimeFormat("sv-SE",{timeZone:"America/New_York"})
const numbers=new Intl.NumberFormat("en-US")
const stepsPerTrip=100

type Snapshot={day:string; total:number; accepted:number}

export default function StepCounter(){
  const [total,setTotal]=useState<number>()
  useEffect(()=>{
    if(!url||!key||location.hostname!=="rchtgpt.github.io"||window.top!==window)return
    const endpoint=url+"/rest/v1/rpc/daily_walker_steps"
    const headers={apikey:key,"Content-Type":"application/json"}
    const intro=document.querySelector(".introEnd")
    if(!intro)return
    let day=nyDate.format(),page=crypto.randomUUID()
    let steps=0,accepted=0,shared=0,ready=false,busy=false,stopped=false,inView=false
    let lastRead=0
    let distance=0,range=0,lastY=0
    const canWalk=!navigator.webdriver && navigator.doNotTrack!=="1" &&
      !("globalPrivacyControl" in navigator && navigator.globalPrivacyControl)

    function rollover(){
      const now=nyDate.format()
      if(now===day)return
      day=now
      page=crypto.randomUUID()
      distance=steps=accepted=shared=lastRead=0
      ready=false
      setTotal(undefined)
    }

    // Send cumulative counts so retrying a batch cannot add it twice.
    async function sync(leaving=false){
      if(stopped||(!leaving&&busy))return
      rollover()
      const writing=steps>accepted
      if(leaving&&!writing)return
      const id=page
      const body=writing?{p_day:day,p_page:id,p_steps:steps}:{}
      if(!leaving)busy=true
      try{
        const response=await fetch(endpoint,{method:"POST",headers,body:JSON.stringify(body),
          keepalive:leaving,signal:leaving?undefined:AbortSignal.timeout(8000)})
        if(!response.ok)throw Error("Counter unavailable")
        const snapshot:Snapshot=await response.json()
        if(stopped||id!==page||snapshot.day!==day)return
        if(!Number.isSafeInteger(snapshot.total)||!Number.isSafeInteger(snapshot.accepted))return
        accepted=Math.max(accepted,snapshot.accepted)
        shared=Math.max(shared,snapshot.total)
        ready=true
        lastRead=Date.now()
        setTotal(shared+steps-accepted)
      }catch{
        // Leave the last confirmed count intact and retry on the next tick.
      }finally{
        if(!leaving)busy=false
      }
    }

    // Keep fractional steps between scroll events. A single flick and many
    // small movements over the same distance should earn the same total.
    function currentY(){return Math.max(0,Math.min(scrollY,range))}
    function measure(){
      const root=document.documentElement
      range=Math.max(0,root.scrollHeight-root.clientHeight)
      lastY=currentY()
    }
    function walk(){
      const y=currentY()
      const delta=Math.abs(y-lastY)
      lastY=y
      if(!delta||!range||document.hidden)return
      rollover()
      distance+=stepsPerTrip*delta/range
      const next=Math.round(distance)
      if(next===steps)return
      steps=next
      if(ready)setTotal(shared+steps-accepted)
    }
    function refresh(){
      if(document.hidden)return
      rollover()
      if(steps>accepted || (inView && Date.now()-lastRead>=5000))void sync()
    }
    function flush(){void sync(true)}
    function visibility(){
      if(document.hidden)flush()
      else {measure();void sync()}
    }
    const observer=new IntersectionObserver(([entry])=>{
      inView=entry.isIntersecting
      if(inView)refresh()
    })
    observer.observe(intro)
    // Establish the baseline after initial section navigation or scroll restoration.
    const layout=new ResizeObserver(measure)
    if(canWalk){
      layout.observe(document.body)
      window.addEventListener("resize",measure)
      window.addEventListener("scroll",walk,{passive:true})
    }
    const timer=window.setInterval(refresh,1500)
    document.addEventListener("visibilitychange",visibility)
    window.addEventListener("pagehide",flush)
    return ()=>{
      stopped=true
      clearInterval(timer)
      observer.disconnect()
      layout.disconnect()
      window.removeEventListener("resize",measure)
      window.removeEventListener("scroll",walk)
      document.removeEventListener("visibilitychange",visibility)
      window.removeEventListener("pagehide",flush)
    }
  },[])
  if(total===undefined)return null
  return <span className="stepCount" title="Across all visitors. Resets at midnight in New York.">
    <Footprints size={16} strokeWidth={1.8} aria-hidden="true"/>
    <span><strong>{numbers.format(total)}</strong> {total===1?"step":"steps"} today<span className="srOnly"> across all visitors, New York time</span></span>
  </span>
}
