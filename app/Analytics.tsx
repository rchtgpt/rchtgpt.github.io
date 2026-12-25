"use client"

import {useEffect} from "react"
import {usePathname} from "next/navigation"

const endpoint="https://rchtgpt.goatcounter.com/count"

function enabled(){
  return location.hostname==="rchtgpt.github.io" &&
    window.top===window && navigator.doNotTrack!=="1" &&
    !("globalPrivacyControl" in navigator && navigator.globalPrivacyControl)
}

// Use GoatCounter's /count protocol directly. The default script includes the
// full query string, which can contain a visitor's archive search.
function count(path:string,title:string,event=false){
  if(!enabled() || document.visibilityState!=="visible")return
  try{
    const data=new URLSearchParams({p:path,t:title,s:String(screen.width),rnd:Math.random().toString(36).slice(2)})
    if(event){
      data.set("e","true")
      // Count every completed animation step, including repeats in one visit.
      if(path==="walker-step")data.set("ns","true")
    }else{
      if(document.referrer){
        const ref=new URL(document.referrer)
        if(ref.origin!==location.origin && /^https?:$/.test(ref.protocol))data.set("r",ref.origin)
      }
      const params=new URLSearchParams(location.search)
      const campaign=new URLSearchParams()
      for(const key of ["utm_source","utm_campaign","utm_medium"]){
        const value=params.get(key)
        if(value && /^[a-z0-9_-]{1,64}$/i.test(value))campaign.set(key,value)
      }
      if(campaign.size)data.set("q","?"+campaign)
    }
    if(navigator.webdriver)data.set("b","153")
    const url=endpoint+"?"+data
    if(!navigator.sendBeacon?.(url))new Image().src=url
  }catch{ /* Analytics must never interrupt navigation or book submissions. */ }
}

export function track(name:string,title:string){
  count(name,title,true)
}

export default function Analytics(){
  const path=usePathname()
  useEffect(()=>{
    if(!enabled() || !/^\/(?:about|books|projects|archive|work\/[a-z0-9-]+)?$/.test(path))return
    function view(){
      if(document.visibilityState!=="visible")return
      document.removeEventListener("visibilitychange",view)
      count(path,document.title)
    }
    document.addEventListener("visibilitychange",view)
    view()
    return ()=>document.removeEventListener("visibilitychange",view)
  },[path])

  useEffect(()=>{
    if(!enabled())return
    const footer=document.querySelector("main#top footer")
    const observer=footer && new IntersectionObserver(([entry])=>{
      if(entry.isIntersecting && entry.intersectionRatio>=.5 && document.visibilityState==="visible"){
        track("reached-footer","Reached the bottom of the homepage")
        observer?.disconnect()
      }
    },{threshold:.5})
    if(footer)observer?.observe(footer)
    return ()=>observer?.disconnect()
  },[])
  return null
}
