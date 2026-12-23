"use client"
import {useEffect,useRef,useState} from "react"
import {ArrowLeft,ArrowRight,ArrowUpRight,Asterisk,Plus,Search,X} from "lucide-react"
import catalog from "../content/projects.md"
import Inline from "./Inline"
import site from "../content/site.md"

const {projects}=catalog
type Project=typeof projects[number]
const categories=["All",...new Set(projects.map(p=>p.category))]
const featured=4

// Preview both layouts from the same project records and permanent URLs.
function useGallery(){
  const [gallery,setGallery]=useState(false)
  useEffect(()=>setGallery(new URLSearchParams(location.search).get("view")==="gallery"),[])
  return gallery
}

function Cards({items,gallery=false,from=""}:{items:Project[];gallery?:boolean;from?:string}){
  return <div className={gallery?"workTiles":"workList"}>
    {items.map(p=><a className="workCard" key={p.slug} href={"/work/"+p.slug+from}>
      <div className="workCover" style={{backgroundColor:p.background}}>
        <img src={p.image} alt="" loading="lazy" decoding="async"/>
      </div>
      <div className="workLabel">
        <small>{p.category} · {p.year}</small>
        <h3>{p.name}</h3>
        {!gallery&&<p>{p.description}</p>}
      </div>
      <ArrowRight aria-hidden="true" size={20}/>
    </a>)}
  </div>
}

export function SelectedWork(){
  const gallery=useGallery()
  const [count,setCount]=useState(featured)
  const block=useRef<HTMLElement>(null)
  useEffect(()=>{
    const n=Number(new URLSearchParams(location.search).get("shown"))
    if(Number.isInteger(n)&&n>featured&&gallery)setCount(Math.min(n,projects.length))
  },[gallery])
  const from=gallery?"?view=gallery"+(count>featured?"&shown="+count:""):""
  function toggle(){
    const collapse=count===projects.length
    const total=collapse?featured:Math.min(count+8,projects.length)
    setCount(total)
    const url=new URL(location.href)
    if(collapse)url.searchParams.delete("shown")
    else url.searchParams.set("shown",String(total))
    history.replaceState(history.state,"",url)
    requestAnimationFrame(()=>{
      const cards=block.current?.querySelectorAll<HTMLAnchorElement>(".workCard")
      cards?.[collapse?0:count]?.focus({preventScroll:true})
      if(collapse)block.current?.scrollIntoView()
    })
  }
  return <section ref={block} id="projects" aria-labelledby="projectTitle" tabIndex={-1}>
    <small>{catalog.label}</small>
    <h2 id="projectTitle"><Inline text={catalog.heading}/></h2>
    <Cards items={projects.slice(0,count)} gallery={gallery} from={from}/>
    {projects.length>featured&&<div className="workActions">
      {gallery&&<button className="action" onClick={toggle}>
        <span className="circle"><Plus size={16}/></span>{count===projects.length?"show fewer":"show more"}
      </button>}
      <a href={"/archive"+from} className="action">
        {!gallery&&<span className="circle"><ArrowRight size={16}/></span>}
        all {projects.length} projects {gallery&&<ArrowRight size={17}/>}
      </a>
      {gallery&&<span className="srOnly" role="status">{count} projects shown</span>}
    </div>}
  </section>
}

function Masthead({back,label}:{back:string;label:string}){
  return <header className="workNav">
    <a href="/" className="logo" aria-label={site.owner+", home"}><Asterisk size={32} strokeWidth={3}/>{site.logo}</a>
    <a href={back}><ArrowLeft size={16}/> {label}</a>
  </header>
}

export function Archive(){
  const gallery=useGallery()
  const [filter,setFilter]=useState("All")
  const [query,setQuery]=useState("")
  const [shown,setShown]=useState("")
  useEffect(()=>{
    const params=new URLSearchParams(location.search)
    const category=params.get("category")
    if(category&&categories.includes(category))setFilter(category)
    setQuery(params.get("q")||"")
    setShown(params.get("shown")||"")
  },[])
  function change(category:string,q:string){
    setFilter(category)
    setQuery(q)
    const url=new URL(location.href)
    if(category==="All")url.searchParams.delete("category")
    else url.searchParams.set("category",category)
    if(q)url.searchParams.set("q",q)
    else url.searchParams.delete("q")
    history.replaceState(history.state,"",url)
  }
  const home=gallery?"?view=gallery"+(shown?"&shown="+encodeURIComponent(shown):""):""
  const from="?archive=1"+(gallery?"&view=gallery":"")+(filter!=="All"?"&category="+encodeURIComponent(filter):"")+(query?"&q="+encodeURIComponent(query):"")
  const matches=projects.filter(p=>(filter==="All"||p.category===filter)&&
    [p.name,p.tools,p.description,p.year,p.category].join(" ").toLowerCase().includes(query.trim().toLowerCase()))
  return <main className="workPage">
    <Masthead back={"/projects"+home} label="Selected work"/>
    <div className="workBody">
      <small>01 / after hours</small><h1>project <em>archive.</em></h1>
      <div className="archiveTools">
        <div className="archiveFilters" role="group" aria-label="Category">
          {categories.map(c=><button key={c} aria-pressed={filter===c} onClick={()=>change(c,query)}>{c}</button>)}
        </div>
        <label><Search size={18}/><input type="search" placeholder="Search projects" aria-label="Search projects" value={query} onChange={e=>change(filter,e.target.value)}/></label>
      </div>
      <small className="archiveCount" role="status">{matches.length} of {projects.length} projects</small>
      <Cards items={matches} gallery={gallery} from={from}/>
      {!matches.length&&<button className="action" onClick={()=>change("All","")}>Clear search and filters</button>}
    </div>
  </main>
}

function linkName(url:string){
  const host=new URL(url).hostname.replace(/^www\./,"")
  return ({"github.com":"GitHub","behance.net":"Behance","youtube.com":"Watch demo","pypi.org":"PyPI","npmjs.com":"npm"} as Record<string,string>)[host]||"Visit site"
}

export function ProjectPage({slug}:{slug:string}){
  const gallery=useGallery()
  const [suffix,setSuffix]=useState("")
  useEffect(()=>setSuffix(location.search),[])
  const fromArchive=new URLSearchParams(suffix).has("archive")
  const index=projects.findIndex(p=>p.slug===slug)
  const p=projects[index],next=projects[(index+1)%projects.length]
  const images=[p.image,...p.gallery.map(g=>g.image)]
  const [current,setCurrent]=useState(0)
  const zoom=useRef<HTMLDialogElement>(null)
  function step(delta:number){setCurrent(i=>(i+delta+images.length)%images.length)}
  const controls=images.length>1&&<div className="imageControls">
    <button aria-label="Previous image" onClick={()=>step(-1)}><ArrowLeft size={18}/></button>
    <span aria-live="polite">{current+1} / {images.length}</span>
    <button aria-label="Next image" onClick={()=>step(1)}><ArrowRight size={18}/></button>
  </div>
  return <main className={"workPage "+(gallery?"splitStory":"longStory")}>
    <Masthead back={(fromArchive?"/archive":"/projects")+suffix} label={fromArchive?"All projects":"Selected work"}/>
    <article className="workBody">
      <div className="storyLayout">
        <div className="storyTitle">
          <small>{p.year}　/　{p.category}</small>
          <h1>{p.name}<em>.</em></h1>
          <p>{p.description}</p>
        </div>
        <figure className="storyArt">
          <button onClick={()=>zoom.current?.showModal()} aria-label={"Enlarge "+p.name+" image"} className="storyZoom">
            <img src={images[current]} alt={p.name+" — project visual "+(current+1)}/>
            <span><Plus size={18}/></span>
          </button>
          <figcaption>{gallery&&images.length>1?
            <div className="imageChoices">{images.map((img,i)=>
              <button key={i} aria-label={"Show image "+(i+1)} aria-pressed={i===current} onClick={()=>setCurrent(i)}>
                <img src={img} alt=""/>
              </button>
            )}</div>:controls}
            {p.note&&<span>{p.note}</span>}
          </figcaption>
        </figure>
        <div className="storyText">
          <aside>
            <small>Details</small><p>{p.tools}</p>
            {[p.url,p.extra].map(url=>url&&<a key={url} href={url} target="_blank" rel="noopener noreferrer">{linkName(url)} <ArrowUpRight size={16}/></a>)}
          </aside>
          <div><p>{p.story}</p><p>{p.process}</p></div>
        </div>
      </div>
      <a href={"/work/"+next.slug+suffix} className="nextWork">
        <img alt="" src={next.image}/><div><small>Next project</small><h2>{next.name}</h2></div><ArrowRight/>
      </a>
    </article>
    <dialog ref={zoom} className="zoomWork" aria-label={p.name} onKeyDown={e=>{
      if(e.key==="ArrowLeft")step(-1)
      if(e.key==="ArrowRight")step(1)
    }} onClick={e=>{if(e.target===zoom.current)zoom.current.close()}}>
      <button className="closeWork" aria-label="Close image" onClick={()=>zoom.current?.close()}><X/></button>
      <img src={images[current]} alt={p.name+" — enlarged visual "+(current+1)}/>{controls}
    </dialog>
  </main>
}
