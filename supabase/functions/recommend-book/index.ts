const headers = {
  "Cache-Control":"no-store",
  "Access-Control-Allow-Origin":"*",
  "Access-Control-Allow-Headers":"apikey, content-type",
  "Access-Control-Allow-Methods":"POST, OPTIONS"
}
const reply=(status:number,data:unknown={})=>Response.json(data,{status,headers})
async function catalog(path:string){
  const r=await fetch("https://openlibrary.org"+path+".json",{
    headers:{"User-Agent":"RachitBookshelf/1.0 (https://github.com/rchtgpt)"},
    redirect:"error",signal:AbortSignal.timeout(6000)
  })
  if(r.status===404)return null
  if(!r.ok)throw Error("Catalog unavailable")
  return await r.json()
}

Deno.serve(async (req:Request)=>{
  if(req.method==="OPTIONS")return new Response(null,{headers})
  if(req.method!=="POST")return reply(405)
  const key=req.headers.get("apikey")
  const keys=JSON.parse(Deno.env.get("SUPABASE_PUBLISHABLE_KEYS") || "{}")
  if(!key || !Object.values(keys).includes(key))return reply(401)
  const input=await req.json().catch(()=>null)
  const id=input?.work_id
  if(typeof id!=="string" || !/^OL[0-9]{1,12}W$/.test(id) || Object.keys(input).length!==1)
    return reply(400)
  try{
    const work=await catalog("/works/"+id)
    const authorKey=work?.authors?.[0]?.author?.key
    if(work?.key!=="/works/"+id || work.type?.key!=="/type/work" ||
       typeof work.title!=="string" || typeof authorKey!=="string" ||
       !/^\/authors\/OL[0-9]{1,12}A$/.test(authorKey))return reply(400)
    const author=await catalog(authorKey)
    if(author?.key!==authorKey || typeof author.name!=="string")return reply(400)
    const token=JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") || "{}").default
    if(!token)return reply(503)
    const r=await fetch(Deno.env.get("SUPABASE_URL")+"/rest/v1/rpc/recommend_book",{
      method:"POST",headers:{apikey:token,"Content-Type":"application/json"},
      body:JSON.stringify({pick:{work_id:id,title:work.title,author:author.name}}),
      signal:AbortSignal.timeout(5000)
    })
    if(!r.ok)return reply([400,409,429].includes(r.status)?r.status:503)
    return reply(201,await r.json())
  }catch{return reply(503)}
})
