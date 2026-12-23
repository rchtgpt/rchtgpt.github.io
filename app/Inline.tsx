// A small safe Markdown subset for the site's blue emphasis and inline links.
export default function Inline({text}:{text:string}){
  return text.split(/(\*[^*]+\*|\[[^\]]+\]\(https?:\/\/[^\s)]+\))/g).map((part,i)=>{
    if(i%2===0)return part
    if(part.startsWith("*"))return <em key={i}>{part.slice(1,-1)}</em>
    const split=part.indexOf("](")
    return <a key={i} href={part.slice(split+2,-1)}>{part.slice(1,split)}</a>
  })
}
