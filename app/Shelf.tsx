"use client"
import shelf from "../content/bookshelf.md"
import Bookcase from "./Bookcase"
import BookSearch from "./BookSearch"
import {track} from "./Analytics"
import {isMine, listBooks, removePick, type PickedBook} from "./recommendations"
import {useEffect,useState,useRef,useCallback} from "react"
import {ArrowUpRight, Plus, X} from "lucide-react"
import {capacity,collection,coverUrl,type Book} from "./books"
import "./shelf.css"

const shelfCovers=[...new Set(collection.flatMap(book=>book.cover?[book.cover]:[]))]

const jackets=[
  ["#17232a","#ffc15d",179],["#302d37","#ead59c",194],["#384536","#faf0cb",209],
  ["#252120","#f6ead9",183],["#f6f2e7","#292321",210],["#eee9dc","#193145",192],
  ["#88b1cd","#152b43",158],["#91654b","#fff4d3",173],["#f4dfae","#912b24",169],
  ["#faf4e7","#483a24",201],["#eb953e","#2b1818",165]
] as const

type View = { kind:"search" } | { kind:"details"; book:Book } | { kind:"remove"; book:PickedBook }

export default function Shelf(){
  const [guests,setGuests]=useState<PickedBook[]>([])
  const [view,setView]=useState<View>()
  const [notice,setNotice]=useState("")
  const [offline,setOffline]=useState(false)
  const [removing,setRemoving]=useState(false)
  const [error,setError]=useState("")
  const dialog=useRef<HTMLDialogElement>(null)
  const latest=useRef<HTMLDivElement>(null)
  const invite=useRef<HTMLButtonElement>(null)

  useEffect(()=>{
    const controller=new AbortController()
    listBooks(controller.signal).then(books=>{
      if(!controller.signal.aborted)setGuests(prev=>prev.length?prev:books)
    }).catch(()=>{if(!controller.signal.aborted)setOffline(true)})
    return ()=>controller.abort()
  },[])

  const open=useCallback((book?:Book)=>{
    if(book)track("book-open","Opened a book")
    setError("")
    setView(book ? {kind:"details",book} : {kind:"search"})
  },[])
  useEffect(()=>{
    if (!view || !dialog.current) return
    if(!dialog.current.open)dialog.current.showModal()
    if(view.kind==="search")dialog.current.querySelector("input")?.focus({preventScroll:true})
    if(view.kind==="remove")dialog.current.querySelector<HTMLButtonElement>(".keepBook")?.focus()
  },[view])

  function added(book:PickedBook, temporary:boolean){
    track("book-recommended","Successfully recommended a book")
    setGuests(prev=>[book,...prev.filter(b=>b.pick_id!==book.pick_id)])
    setNotice(temporary ? "Added. Browser storage is off, so you can only remove it until you refresh." : "Thanks! “"+book.title+"” is on the shelf.")
    setView(current=>current===view ? undefined : current)
    requestAnimationFrame(()=>{
      if(!dialog.current){
        latest.current?.querySelector("button")?.focus({preventScroll:true})
        latest.current?.scrollIntoView({block:"nearest"})
      }
    })
  }

  async function remove(book:PickedBook){
    setRemoving(true)
    setError("")
    try{
      if(!await removePick(book)){
        setError("This pick is no longer available to remove from this browser.")
        return
      }
      setGuests(prev=>prev.filter(b=>b.pick_id!==book.pick_id))
      setNotice("“"+book.title+"” removed.")
      setView(current=>current===view ? undefined : current)
      requestAnimationFrame(()=>{if(!dialog.current)invite.current?.focus({preventScroll:true})})
    }catch{setError("Couldn’t remove the book. Please try again.")}
    finally{setRemoving(false)}
  }

  function spine(book:PickedBook,i:number){
    const [backgroundColor,color,width]=jackets[i%jackets.length]
    return <button className={"spine jacket"+i} title={book.title} key={book.pick_id} onClick={()=>open(book)}
      style={{backgroundColor,color,width,height:20+i%3*2,fontSize:book.title.length>32?10:12}}
      aria-label={book.title+(book.author?" by "+book.author:"")}>
      <span>{book.title}</span><b aria-hidden="true">{["✳","◈","✷","❧"][i%4]}</b>
    </button>
  }
  return <section id="books" tabIndex={-1} aria-labelledby="shelfTitle">
    {/* Start with the page and keep the images in the browser cache for the dialog. */}
    <div hidden>
      {shelfCovers.map(id=><img key={id} src={coverUrl(id)} alt="" loading="eager" fetchPriority="low" decoding="async"/>)}
    </div>
    <small>{shelf.label}</small>
    <Bookcase open={open}/>
    {collection.length>capacity&&<div className="moreBooks">{collection.slice(capacity).map(b=>
      <button key={b.work_id} onClick={()=>open(b)}>{b.title}</button>)}</div>}
    <button ref={invite} className="action invite" onClick={()=>open()} aria-haspopup="dialog">
      <span className="circle"><Plus size={16} strokeWidth={1.7} aria-hidden="true"/></span>{shelf.invite}
    </button>
    <div className="pickNotice" role="status">{notice}</div>
    {offline&&<p>Visitor picks are temporarily unavailable.</p>}
    <div ref={latest} className="guestBooks">
      {guests.length>0&&<><small>{shelf.visitors}</small>
        <div className="shelf">{guests.map((book,i)=>
          <div className="pickRow" key={book.pick_id}>
            {spine(book,i+5)}
            {isMine(book)&&<button className="managePick" aria-label={"Remove "+book.title} onClick={()=>{
              setError("");setView({kind:"remove",book})
            }}>Remove</button>}
          </div>)}</div></>}
    </div>
    {view&&<dialog ref={dialog} aria-labelledby="bookTitle" onClose={()=>setView(undefined)}
      onClick={e=>{if(e.target===dialog.current)dialog.current?.close()}}>
      <div className="bookCard">
        <button className="closeBook" aria-label="Close" onClick={()=>dialog.current?.close()}><X size={20} strokeWidth={1.6}/></button>
        {view.kind==="search" ? <BookSearch onAdded={added}/> :
          view.kind==="details" ? <div className="bookDetail">
            <small>{isMine(view.book)?"your pick":"pick_id" in view.book?"visitor pick":"my shelf"}</small>
            <div className="bookSummary">
              {view.book.cover&&<img className="detailCover" alt="" src={coverUrl(view.book.cover)} onError={e=>e.currentTarget.hidden=true}/>}
              <div>
                <h3 id="bookTitle">{view.book.title}</h3>
                {view.book.author&&<p>{view.book.author.split(" · ").map((credit,i)=>
                  <span key={i}>{credit}</span>)}</p>}
              </div>
            </div>
            <div className="pickActions">
              <a href={view.book.edition?"https://openlibrary.org/books/"+view.book.edition:view.book.work_id?"https://openlibrary.org/works/"+view.book.work_id:"https://openlibrary.org/search?q="+encodeURIComponent(view.book.title+" "+view.book.author)}>Open Library <ArrowUpRight size={15}/></a>
              {isMine(view.book)&&<button className="managePick" onClick={()=>{
                if(isMine(view.book))setView({kind:"remove",book:view.book})
              }}>Remove my pick</button>}
            </div>
          </div> :
          <div className="bookDetail">
            <h3 id="bookTitle">remove this <em>book?</em></h3>
            <p>“{view.book.title}” will disappear from the shelf for everyone.</p>
            <div role="alert">{error}</div>
            <div className="pickActions">
              <button className="keepBook" disabled={removing} onClick={()=>dialog.current?.close()}>Keep book</button>
              <button className="pickPrimary destructive" disabled={removing} onClick={()=>remove(view.book)}>
                {removing?"Removing…":"Remove"}
              </button>
            </div>
          </div>}
      </div>
    </dialog>}
  </section>
}
