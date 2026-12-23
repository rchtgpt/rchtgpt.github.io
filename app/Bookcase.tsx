import shelf from "../content/bookshelf.md"
import Inline from "./Inline"
import { useEffect, useRef, useState, type KeyboardEvent } from "react"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { original, rows, headroom, shelfHeight, type Book } from "./books"

// Project the spines onto the resting view of the shelf. These buttons also
// keep the still image interactive while Three.js loads or if WebGL is off.
function targets(row: typeof rows[number],onTop=false) {
  return row.map(({book,x,y,width,height,upright})=>({
    book, onTop, x:x+258.5, y:headroom+58-y, width:upright?height:width, height:upright?width:height
  }))
}
const items = [
  ...targets(rows[0]), ...targets(rows[1]).reverse(),
  {book:undefined, onTop:false, x:260, y:headroom+56, width:64, height:78},
  ...targets(rows[2]), ...rows.slice(3).flatMap(row=>targets(row,true))
]

export default function Bookcase({open}:{open:(book?:Book)=>void}) {
  const viewport=useRef<HTMLDivElement>(null)
  const canvas=useRef<HTMLCanvasElement>(null)
  const [ready,setReady]=useState(false)
  const [active,setActive]=useState(0)
  const [edges,setEdges]=useState({left:false,right:false})

  useEffect(()=>{
    const el=viewport.current!
    const measure=()=>{
      const left=el.scrollLeft>1
      const right=el.scrollLeft+el.clientWidth<el.scrollWidth-1
      setEdges(old=>old.left===left && old.right===right ? old : {left,right})
    }
    // Start on the bear so the invitation is visible on a narrow screen too.
    const size=new ResizeObserver(()=>{
      el.scrollLeft=(el.scrollWidth-el.clientWidth)/2
      measure()
    })
    size.observe(el)
    el.addEventListener("scroll",measure,{passive:true})
    return ()=>{size.disconnect();el.removeEventListener("scroll",measure)}
  },[])

  useEffect(()=>{
    let stopped=false, dispose:(()=>void)|undefined
    let timer=0
    const touch=matchMedia("(pointer: coarse)").matches
    // Texture generation and shader compilation can block a swipe. Keep
    // the interactive still available until touch scrolling has settled.
    let loading=false
    let mount:typeof import("./model").mount|undefined
    function schedule(){
      clearTimeout(timer)
      timer=window.setTimeout(load,touch?220:0)
    }
    async function load(){
      if(stopped || loading || !canvas.current)return
      try{
        if(!mount){
          loading=true
          mount=(await import("./model")).mount
          loading=false
          if(stopped || !canvas.current)return
          // A new swipe may have started during the import.
          if(touch){schedule();return}
        }
        dispose=mount(canvas.current,open)
        setReady(true)
      }catch{ /* Keep the accessible still view. */ }
      window.removeEventListener("scroll",schedule)
    }
    const observer=new IntersectionObserver(([entry])=>{
      if(!entry.isIntersecting)return
      observer.disconnect()
      if(touch)window.addEventListener("scroll",schedule,{passive:true})
      schedule()
    },{rootMargin:"600px"})
    observer.observe(viewport.current!)
    return ()=>{
      stopped=true
      clearTimeout(timer)
      window.removeEventListener("scroll",schedule)
      observer.disconnect()
      dispose?.()
    }
  },[open])

  function pan(direction:number){
    const el=viewport.current!
    const end=el.scrollWidth-el.clientWidth
    const center=end/2
    const left=(center-el.scrollLeft)*direction>1 ? center : direction>0 ? end : 0
    el.scrollTo({left,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})
  }

  function browse(event:KeyboardEvent<HTMLDivElement>){
    const next:Record<string,number>={
      ArrowLeft:active-1,ArrowRight:active+1,Home:0,End:items.length-1
    }
    if(!(event.key in next))return
    event.preventDefault()
    const i=Math.min(items.length-1,Math.max(0,next[event.key]))
    event.currentTarget.querySelectorAll("button")[i].focus()
  }

  return <>
    <div className="shelfHeading">
      <h2 id="shelfTitle"><Inline text={shelf.heading}/></h2>
      {(edges.left||edges.right)&&<div className="controls">
        <button disabled={!edges.left} aria-label="Scroll bookshelf left" onClick={()=>pan(-1)}><ArrowLeft/></button>
        <button disabled={!edges.right} aria-label="Scroll bookshelf right" onClick={()=>pan(1)}><ArrowRight/></button>
      </div>}
    </div>
    <div className="shelfViewport" ref={viewport} tabIndex={-1} data-left={edges.left} data-right={edges.right}>
      <div style={{"--case-top":(headroom+7)/shelfHeight*100+"%", "--case-bottom":8/shelfHeight*100+"%"} as React.CSSProperties}
        className={"modelShelf"+(ready?" live":original?"":" textShelf")}>
        <canvas ref={canvas} aria-hidden="true" width={520} height={shelfHeight} style={{aspectRatio:"520/"+shelfHeight}}/>
        <div role="toolbar" aria-label="My bookshelf. Use left and right arrows to browse." onKeyDown={browse}>
          {items.map(({book,onTop,x,y,width,height},i)=>
            <button key={book?.work_id??"teddy"} className={!book?"teddy":onTop?"topSpine":undefined}
              aria-label={book?.title??("Teddy bear, "+shelf.invite)}
              tabIndex={active===i?0:-1} onFocus={()=>setActive(i)} onClick={()=>open(book)}
              title={book?.title??shelf.invite} aria-haspopup="dialog"
              style={{left:x/520*100+"%",top:y/shelfHeight*100+"%",width:width/520*100+"%",height:height/shelfHeight*100+"%"}}>
              {book&&(onTop||!original)&&!ready&&<span>{book.title}</span>}
              {!book&&<svg aria-hidden="true" viewBox="0 0 22 30" fill="none" stroke="currentColor" strokeLinecap="round">
                <path d="M4 8C4 1 18 0 18 8.4c0 6.5-7.7 5.4-7.7 11" strokeWidth="3.2"/>
                <circle cx="10" cy="26" r="2.1" fill="currentColor" stroke="none"/>
              </svg>}
            </button>
          )}
        </div>
      </div>
    </div>
    <div aria-hidden="true" className="focusedBook">{items[active].book?.title??shelf.invite}</div>
  </>
}
