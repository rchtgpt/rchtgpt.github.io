"use client"
import home from "../content/home.md"
import about from "../content/about.md"
import {SelectedWork} from "./Projects"
import site from "../content/site.md"
import Inline from "./Inline"
import Shelf from "./Shelf"
import Tour from "./Tour"
import StepCounter from "./StepCounter"
import {track} from "./Analytics"
import {flushSync} from "react-dom"
import {useState, useEffect, useRef, type MouseEvent} from "react"
import {ArrowUpRight, ArrowRight, ArrowLeft, ArrowDown, ArrowUp, Asterisk, Menu, X} from "lucide-react"

const {photos}=about
function Album(){
  const [position,setIndex]=useState(0)
  const index=position % (photos.length || 1)
  const touch=useRef(0)
  if(!photos.length)return null
  function move(step:number){ setIndex(i=>(i+photos.length+step)%photos.length) }
  return <aside aria-label="Photo album" onKeyDown={event=>{
    if(event.key==="ArrowLeft" || event.key==="ArrowRight"){
      event.preventDefault()
      move(event.key==="ArrowRight"?1:-1)
    }
  }}>
    <button className="stack" disabled={photos.length===1} aria-label="Next photograph" onClick={()=>move(1)}
      onTouchStart={event=>{touch.current=event.touches[0].clientX}}
      onTouchEnd={event=>{
        const delta=event.changedTouches[0].clientX-touch.current
        if(Math.abs(delta)>40)move(delta<0?1:-1)
      }}>
      {[2,1,0].slice(-photos.length).map(offset=>{
        const {image:file,alt,position}=photos[(index+offset)%photos.length]
        return <img key={file+offset} src={file} style={{objectPosition:position}} loading="lazy" decoding="async" draggable={false} alt={offset?"":alt}/>
      })}
    </button>
    {photos.length>1&&<div className="controls">
      <button aria-label="Previous photograph" onClick={()=>move(-1)}><ArrowLeft/></button>
      <span aria-live="polite" aria-atomic="true">
        <span className="srOnly">{photos[index].alt}, photograph </span>
        {String(index+1).padStart(2,"0")} / {String(photos.length).padStart(2,"0")}
      </span>
      <button aria-label="Next photograph in album" onClick={()=>move(1)}><ArrowRight/></button>
    </div>}
  </aside>
}
function Social(){
 return <div className="social">{site.socials.map(({name,url})=>
   <a key={url} href={url} onClick={()=>track("social-"+name.toLowerCase(),"Social · "+name)}>{name} <ArrowUpRight size={16}/></a>)}</div>
}
function Copyright(){
  const [year,setYear]=useState("")
  useEffect(()=>{
    const formatter=new Intl.DateTimeFormat("en-US",{timeZone:"America/New_York",year:"numeric"})
    const hour=3600000
    let timer:number
    function refresh(){
      window.clearTimeout(timer)
      const now=Date.now()
      setYear(formatter.format(now))
      // Align with the hour so a tab opened mid-hour updates at midnight.
      timer=window.setTimeout(refresh,hour-now%hour)
    }
    refresh()
    document.addEventListener("visibilitychange",refresh)
    return ()=>{
      window.clearTimeout(timer)
      document.removeEventListener("visibilitychange",refresh)
    }
  },[])
  return <span className="copyright">{site.copyright.replace("{year}",year)}</span>
}
function scrollToSection(animate: boolean) {
  const section = location.pathname.split("/")[1] || "top"
  const smooth = animate && !matchMedia("(prefers-reduced-motion: reduce)").matches
  const target = document.getElementById(section)
  if (animate) target?.focus({preventScroll:true})
  target?.scrollIntoView({ behavior: smooth ? "smooth" : "instant" })
}

function navigate(event: MouseEvent<HTMLAnchorElement>) {
  if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  const path = event.currentTarget.pathname
  if (path !== location.pathname || location.hash) history.pushState(null, "", path+location.search)
  scrollToSection(true)
}

export default function Home(){
  const [menuOpen,setMenuOpen]=useState(false)
  const toggle=useRef<HTMLButtonElement>(null)
  const header=useRef<HTMLElement>(null)
  useEffect(()=>{
    if(!menuOpen)return
    function dismiss(event:Event){
      if(!header.current?.contains(event.target as Node))setMenuOpen(false)
    }
    function escape(event:KeyboardEvent){
      if(event.key==="Escape"){
        setMenuOpen(false)
        toggle.current?.focus()
      }
    }
    document.addEventListener("pointerdown",dismiss)
    document.addEventListener("focusin",dismiss)
    document.addEventListener("keydown",escape)
    return ()=>{
      document.removeEventListener("pointerdown",dismiss)
      document.removeEventListener("focusin",dismiss)
      document.removeEventListener("keydown",escape)
    }
  },[menuOpen])
  function followLink(event:MouseEvent<HTMLAnchorElement>){
    if(menuOpen)flushSync(()=>setMenuOpen(false))
    navigate(event)
  }

  useEffect(() => {
    const previous = history.scrollRestoration
    history.scrollRestoration = "manual"
    if (location.pathname !== "/") scrollToSection(false)
    const restore = () => scrollToSection(true)
    window.addEventListener("popstate", restore)
    return () => {
      window.removeEventListener("popstate", restore)
      history.scrollRestoration = previous
    }
  }, [])

 return <main id="top" tabIndex={-1}>
   <header ref={header}>
     <a className="logo" href="/" aria-label={site.owner+", home"} onClick={followLink}><Asterisk size={32} strokeWidth={3}/>{site.logo}</a>
     <button ref={toggle} className="menuToggle" type="button" aria-controls="mainNav"
       aria-label={menuOpen?"Close menu":"Open menu"} aria-expanded={menuOpen}
       onClick={()=>setMenuOpen(open=>!open)}>
       {menuOpen?<X aria-hidden="true"/>:<Menu aria-hidden="true"/>}
     </button>
     <nav id="mainNav" aria-label="Main">
       <a href="/projects" onClick={followLink}>{site.projectsNav}</a>
       <a href="/about" onClick={followLink}>{site.aboutNav}</a>
       <a href="/books" onClick={followLink}>{site.booksNav}</a>
     </nav>
   </header>
   <Tour/>
   <div className="intro">
     <small className="location"><span aria-hidden="true">📍</span> {home.location}</small>
     <h1>{home.greeting} <em>{home.name}</em><span id="period">.</span></h1>
     <p>{home.intro}</p>
     <p><Inline text={home.current}/></p>
     <div className="introEnd">
       <a className="action" href="/projects" onClick={navigate}>
         <span className="circle"><ArrowDown size={16}/></span>{home.scroll}<span className="srOnly"> to projects</span>
       </a>
       <StepCounter/>
     </div>
   </div>
   <SelectedWork/>
   <section id="about" aria-labelledby="aboutTitle" tabIndex={-1}>
     <div>
       <small>{about.label}</small>
       <h2 id="aboutTitle"><Inline text={about.heading}/></h2>
       {about.body.split(/\n\s*\n/).filter(Boolean).map((text,i)=><p key={i}><Inline text={text}/></p>)}
     </div>
     <Album/>
   </section>
   <Shelf/>
   <section id="outro">
    <div className="sky"><span id="roof"/>
    <svg viewBox="0 0 1000 230" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinejoin="round">
      <path d="M0 225h1000M0 225v-58h42v-42h31v100m0-32h35V94h14V74h28v20h12v131m0-64h44v64m0-32h42V42h12l13-32 12 32h11v183m0-52h38v-51h43v103m0-29h58V93h22V78h28v15h21v132m0-63h48v63m0-38h26v-54h18v-23h11V85h8V36h18v49h8v25h11v23h18v92m0-56h45v56m0-85h45v85m0-137h108v137m0-41h36v-69h44v110m0-37h70"/>
      <path d="M616 36V4M134 74V47m8 28V56M784 88V63m0 4h32m-32 9h25M318 64q8 -7 16 1 5 -10 15 -9M371 40q8 -6 14 1 3 -8 12 -8"/>
      {[117,142,261,280,347,447,472,603,624,770,795,820,902].map(x=><path key={x} d={'M'+x+' 146v9m0 12v9m0 12v9'}/>)}
    </svg></div>
   </section>
   <footer>
     <Social/>
     <a className="back" href="/" onClick={navigate}>{site.back} <ArrowUp size={16}/></a>
     <Copyright/>
   </footer>
 </main>
}
