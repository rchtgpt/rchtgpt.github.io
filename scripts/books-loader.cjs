const {execFile} = require("node:child_process")
const run = require("node:util").promisify(execFile)
const saved = require("./shelf-cache.json")
const pending = new Map()
let queue = Promise.resolve()

// Serialize new lookups across the Next client and server compilers.
function lookup(path) {
  if (!pending.has(path)) {
    const result = queue.then(async () => {
      const {stdout} = await run("curl", ["-fsS","--max-time","15","--retry","2",
        "-A","RachitBookshelf/1.0 (https://github.com/rchtgpt)", "https://openlibrary.org/"+path+".json"])
      return JSON.parse(stdout)
    })
    queue = result.catch(()=>pending.delete(path)).then(()=>new Promise(done=>setTimeout(done,1050)))
    pending.set(path,result)
  }
  return pending.get(path)
}

async function resolveBook(link) {
  const match=/^https:\/\/openlibrary\.org\/(works|books)\/(OL\d{1,12}[WM])(?:[/?#].*)?$/.exec(link)
  if (!match || (match[1]==="works")!==match[2].endsWith("W")) throw Error("Expected an Open Library work or edition URL: "+link)
  const id=match[2]
  if(saved[id])return {...saved[id],work_id:id}
  const entry=await lookup(match[1]+"/"+id)
  const work_id=id.endsWith("W")?id:entry.works?.[0]?.key?.split("/").pop()
  if(!/^OL\d+W$/.test(work_id) || !entry.title)throw Error("Incomplete record: "+link)
  const authors=[]
  for(const record of (entry.authors||[]).slice(0,4)){
    const key=(record.author||record).key
    if(/^\/authors\/OL\d+A$/.test(key))authors.push((await lookup(key.slice(1))).name)
  }
  return {title:entry.title, author:[...new Set(authors)].join(" & ")||entry.by_statement||"",work_id,
    edition:id.endsWith("M")?id:undefined,cover:entry.covers?.find(n=>n>0)}
}

module.exports=async function(source){
  const books=[]
  const {books:links=[]}=require("./content-loader.cjs").frontmatter(source)
  for(const url of links||[]){
    const book=await resolveBook(url)
    if(books.some(b=>b.work_id===book.work_id))throw Error("Duplicate shelf work: "+url)
    books.push(book)
  }
  const original=Object.keys(saved).join()===books.slice(0,16).map(b=>b.work_id).join()&&!books.slice(0,16).some(b=>b.edition)
  return "export default "+JSON.stringify(books)+"; export const original="+original
}
