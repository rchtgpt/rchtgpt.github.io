import shelf from "../content/bookshelf.md"
import Inline from "./Inline"
import { useEffect, useRef, useState, type FormEvent } from "react"
import { ArrowLeft, ArrowRight, ArrowUpRight, Asterisk, ChevronLeft, ChevronRight, Search } from "lucide-react"
import { recommend, type Match, type PickedBook } from "./recommendations"
import { Portrait } from "./Portrait"

type Hit = { key:string; title:string; author_name?:string[]; cover_i?:number }
const cache = new Map<string, Match[]>()
const pageSize = 3
let nextRequest = 0

async function searchCatalog(q: string, signal: AbortSignal) {
  nextRequest = Date.now() + 1050
  const params = new URLSearchParams({q, limit:"9"})
  const r = await fetch("https://openlibrary.org/search.json?" + params, {
    signal: AbortSignal.any([signal, AbortSignal.timeout(10000)])
  })
  if (!r.ok) throw Error("Catalog unavailable")
  const {docs}: {docs:Hit[]} = await r.json()
  const books = docs.flatMap(d => {
    const id = /^\/works\/(OL[0-9]+W)$/.exec(d.key)?.[1]
    const author = d.author_name?.[0]
    if (!id || !author || !d.title || d.title.length > 90 || author.length > 60) return []
    return [{work_id:id, title:d.title, author, cover:d.cover_i}]
  })
  if (books.length) {
    if (cache.size >= 40) cache.delete(cache.keys().next().value!)
    cache.set(q, books)
  }
  return books
}

function Cover({book}: {book:Match}) {
  return <span className="pickCover" aria-hidden="true">
    <Asterisk size={18}/>
    {book.cover && <img alt="" src={`https://covers.openlibrary.org/b/id/${book.cover}-M.jpg`}
      onError={e => e.currentTarget.hidden = true}/>}
  </span>
}

function Reader() {
  return <svg className="reader" viewBox="0 0 174 98" aria-hidden="true" fill="none"
    stroke="#201f1c" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 87h156M3 87h1M169 87h2"/>
    <path fill="#201f1c" d="M54 85Q55 50 81 49Q116 45 121 86Z"/>
    <g transform="translate(84 98) rotate(-7 0 -60)"><Portrait/></g>
    <path fill="#fffdf6" d="M52 49 Q70 45 88 57Q101 46 124 49L118 80H59Z"/>
    <path fill="var(--blue)" d="M48 52Q70 51 88 60Q105 52 128 52L118 83Q99 81 88 87Q73 82 58 83Z"/>
    <path d="M88 60v26M84 60l1 25"/>
    <path stroke="#fffdf6" d="M105 62v11m-5-8 10 5m-10 0 10-5"/>
    <path fill="#fff9ef" d="M54 67c-11 1-7 16 4 12 5-2 1-14-4-12Zm69 0c10 1 6 15-4 12-5-2-2-13 4-12Z"/>
    <path stroke="var(--blue)" d="M50 33l-9-5m13-2-5-9m-4 23-10-1M125 21l4-10m-11 8-1-6m14 16 8-3"/>
    <path d="M21 86h24l-2-16H23Zm3-12h18m-8-6c-6-5 5-7 0-13"/>
  </svg>
}

type Props = { onAdded:(book:PickedBook, temporary:boolean)=>void }
export default function BookSearch({onAdded}: Props) {
  const [query,setQuery] = useState("")
  const [request,setRequest] = useState<{q:string}>()
  const [results,setResults] = useState<Match[]>([])
  const [status,setStatus] = useState("")
  const [page,setPage] = useState(0)
  const [choice,choose] = useState<Match>()
  const [busy,setBusy] = useState(false)
  const [error,setError] = useState("")
  const body = useRef<HTMLDivElement>(null)
  const returnTo = useRef<number | null>(null)
  const pages = Math.ceil(results.length/pageSize)
  const searching = !!request && !status && !results.length

  // Only an explicit form submission starts a request. Editing invalidates it.
  useEffect(() => {
    if (!request) return
    const controller = new AbortController()
    const timer = setTimeout(async () => {
      try {
        const books = await searchCatalog(request.q, controller.signal)
        if (controller.signal.aborted) return
        setResults(books)
        setStatus(books.length ? "" : "No matches. Try a different title or author.")
      } catch {
        if (!controller.signal.aborted) setStatus("Open Library is unavailable. Try searching again.")
      }
    }, Math.max(0, nextRequest - Date.now()))
    return () => { clearTimeout(timer); controller.abort() }
  }, [request])

  function search(e:FormEvent) {
    e.preventDefault()
    const q = query.trim().toLowerCase()
    if (!q || searching) return
    const cached = cache.get(q)
    setRequest(cached ? undefined : {q})
    setPage(0)
    setResults(cached ?? [])
    setStatus("")
    body.current?.focus({preventScroll:true})
  }

  function edit(value:string) {
    setRequest(undefined)
    setQuery(value)
    setResults([])
    setStatus("")
  }

  async function add() {
    if (!choice || busy) return
    setBusy(true)
    setError("")
    try {
      const result = await recommend(choice)
      if (result.book) onAdded(result.book, result.temporary)
      else setError(result.error)
    } catch {
      setError("Couldn’t connect. Please try again.")
    } finally {
      setBusy(false)
    }
  }

  useEffect(() => {
    if (!choice && returnTo.current !== null) {
      body.current?.querySelectorAll("button")[returnTo.current]?.focus()
      returnTo.current = null
    }
  }, [choice])

  return <div className="pickPanel">
    <h3 id="bookTitle"><Inline text={shelf.dialog}/></h3>
    {choice ? <div className="pickReview bookReveal">
      <button className="pickBack" onClick={()=>{ choose(undefined); setError("") }} disabled={busy} autoFocus>
        <ArrowLeft size={16}/> Back to results
      </button>
      <div className="chosenBook">
        <Cover book={choice}/>
        <strong>{choice.title}</strong>
        <span>{choice.author}</span>
      </div>
      <div role="alert">{error}</div>
      <div className="pickActions">
        <span>{shelf.privacy}</span>
        <button className="pickPrimary" onClick={add} disabled={busy}>
          {busy ? "Adding…" : "Recommend"} <ArrowRight size={16}/>
        </button>
      </div>
    </div> : <>
      <form className="pickSearch" role="search" onSubmit={search}>
        <Search size={18} strokeWidth={1.7} aria-hidden="true"/>
        <input type="search" placeholder={shelf.placeholder} aria-label={shelf.placeholder}
          autoComplete="off" enterKeyHint="search" maxLength={100} value={query}
          onChange={e=>edit(e.target.value)}/>
        <button disabled={!query.trim() || searching}>Search <ArrowRight size={16}/></button>
      </form>
      <div className="pickBody" tabIndex={-1} ref={body}>
        <div className="pickHint" role="status">
          {results.length ? <span className="srOnly">{results.length} results, page {page+1} of {pages}</span> :
            <><Reader/><span>{searching ? "Searching…" : status || shelf.prompt}</span></>}
        </div>
        {results.length>0 && <div key={page} className="matches bookReveal">
          {results.slice(page*pageSize,(page+1)*pageSize).map((book,i)=>
            <button key={book.work_id} type="button" onClick={()=>{returnTo.current=i; choose(book)}}>
              <Cover book={book}/>
              <span><strong>{book.title}</strong><span>{book.author}</span></span>
              <ChevronRight size={16} aria-hidden="true"/>
            </button>)}
        </div>}
      </div>
      <div className="pickFoot">
        <a href="https://openlibrary.org/" target="_blank" rel="noreferrer">Open Library <ArrowUpRight size={13}/></a>
        {pages>1 && <div className="pickPages">
          <button aria-label="Previous results" disabled={!page} onClick={()=>setPage(page-1)}><ChevronLeft size={17}/></button>
          <span>{page+1} / {pages}</span>
          <button aria-label="Next results" disabled={page===pages-1} onClick={()=>setPage(page+1)}><ChevronRight size={17}/></button>
        </div>}
      </div>
    </>}
  </div>
}
