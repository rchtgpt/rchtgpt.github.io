// Callers supply only the expected digest. Never accept a URL or books from a request.
const source = "https://rchtgpt.github.io/read-books.json"
Deno.serve(async (req:Request)=>{
  if(req.method!=="POST")return new Response(null,{status:405})
  const key=req.headers.get("apikey")
  const keys=JSON.parse(Deno.env.get("SUPABASE_PUBLISHABLE_KEYS") || "{}")
  if(!key || !Object.values(keys).includes(key))return new Response(null,{status:401})
  const expected=req.headers.get("x-shelf-sha256")
  if(!expected || !/^[a-f0-9]{64}$/.test(expected))return new Response(null,{status:400})
  try{
    // Pages may take a few seconds to serve the new artifact.
    const response=await fetch(source+"?v="+Date.now(),{
      redirect:"error",signal:AbortSignal.timeout(8000)
    })
    if(!response.ok)throw Error("Reading list unavailable")
    const bytes=await response.arrayBuffer()
    const hash=await crypto.subtle.digest("SHA-256",bytes)
    const digest=Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,"0")).join("")
    if(digest!==expected)throw Error("Waiting for published version")
    const books=JSON.parse(new TextDecoder().decode(bytes))
    if(!Array.isArray(books) || !books.every(b=>typeof b?.title==="string" &&
        b.title.trim() && /^OL[0-9]{1,12}W$/.test(b.work_id)))throw Error("Invalid list")
    const token=JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") || "{}").default
    if(!token)throw Error("Sync unavailable")
    const result=await fetch(Deno.env.get("SUPABASE_URL")+"/rest/v1/rpc/sync_read_books",{
      method:"POST",headers:{apikey:token,"Content-Type":"application/json"},
      body:JSON.stringify({books}),signal:AbortSignal.timeout(5000)
    })
    if(!result.ok || await result.json()!==books.length)throw Error("Sync failed")
    return Response.json({synced:books.length})
  }catch{
    return new Response("Could not sync published books",{status:503})
  }
})
