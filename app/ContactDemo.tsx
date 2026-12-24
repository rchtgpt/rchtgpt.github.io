"use client"

import {useState} from "react"
import {ArrowRight, Check, RotateCcw} from "lucide-react"
import {scan,examples,filterRows,originalLabel,label,type Filter} from "./contactNames"
import s from "./ContactDemo.module.css"

const changes = scan(examples)
const filters: Filter[] = ["All","Case","Spacing"]

export default function ContactDemo(){
  const [filter,setFilter] = useState<Filter>("All")
  const [selected,setSelected] = useState<string[]>([])
  const [step,setStep] = useState<"select"|"review"|"saved">("select")
  const editing = step==="select"
  const saved = step==="saved"
  const batch = changes.filter(c=>selected.includes(c.before.id))
  const list = editing ? filterRows(changes,filter,"") : batch
  function toggle(id:string){
    const next = selected.includes(id) ? selected.filter(x=>x!==id) : [...selected,id]
    setSelected(next)
    if(!next.length)setStep("select")
  }
  return <section className={s.demo} aria-label="Rename Contacts interactive sample">
    <div className={s.copy}>
      <small>Interactive demo</small>
      <h2>Try a cleanup.</h2>
      <p>Pick a few names and preview the edits. Dots show extra spaces. These are sample contacts, so nothing on your phone changes.</p>
    </div>
    <div className={s.panel}>
      <div className={s.top} aria-live="polite">
        <strong>{editing?"Suggestions":saved?"Changes applied":"Review edits"}</strong>
        <span>{editing?"12 scanned":batch.length+" selected"}</span>
      </div>
      {editing&&<div className={s.tabs}>{filters.map(f=>
        <button key={f} aria-pressed={filter===f} onClick={()=>setFilter(f)}>{f}</button>)}</div>}
      {list.map(c=>{
        const checked=selected.includes(c.before.id)
        const names=<><b>{label(c.after)}</b><span>{originalLabel(c)}</span></>
        return saved ? <div className={s.row} key={c.before.id}><b>{label(c.after)}</b><Check size={18}/></div> :
          <button key={c.before.id} className={s.row} aria-pressed={checked} onClick={()=>toggle(c.before.id)}>
            {names}<i>{checked&&<Check size={15} strokeWidth={3}/>}</i>
          </button>
      })}
      <button className={s.cta} disabled={!selected.length} onClick={()=>setStep(editing?"review":saved?"select":"saved")}>
        {editing?(batch.length?"Review selected ("+batch.length+")":"Select names to review"):saved?"Undo sample edits":"Apply to sample"}
        {saved?<RotateCcw size={16}/>:<ArrowRight size={16}/>}
      </button>
      {step==="review"&&<button className={s.back} onClick={()=>setStep("select")}>Back to suggestions</button>}
    </div>
  </section>
}
