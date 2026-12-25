const fs=require("node:fs")
const path=require("node:path")
const {parse}=require("yaml")

function frontmatter(source){
  const parts=source.replaceAll("\r\n","\n").match(/^---\n([\s\S]*?)\n---[ \t]*(?:\n|$)([\s\S]*)$/)
  if(!parts)throw Error("Expected Markdown with YAML between two --- lines")
  return {...parse(parts[1]),body:parts[2].trim()}
}

// Validate against the same fields used by the editor before exporting pages.
function validate(data,fields,location){
  for(const field of fields){
    const key=field.name
    const label=location+"."+key
    if(field.list){
      data[key]??=[]
      if(!Array.isArray(data[key]))throw Error(label+" must be a list")
      data[key].forEach((item,i)=>validate(item,field.fields,label+"["+i+"]"))
      continue
    }
    const value=data[key]
    if(!value&&!field.required){data[key]="";continue}
    if(typeof value!=="string"||!value.trim())throw Error(label+" needs text")
    if(key==="youtube"){
      const url=new URL(value)
      const host=url.hostname.replace(/^www\./,"")
      const id=host==="youtu.be"?url.pathname.slice(1):
        host==="youtube.com"&&url.pathname==="/watch"?url.searchParams.get("v"):null
      if(!id||!/^[-\w]{11}$/.test(id))throw Error(label+" needs a YouTube share or watch URL")
      data[key]=id
    }
    if((key==="url"||key==="extra")&&!/^https?:\/\/[^\s]+$/i.test(value))throw Error(label+" needs an http or https URL")
    if(["image","file"].includes(field.type)&&!/^\/(?!\/)/.test(value))throw Error(label+" needs a local file path beginning with /")
  }
}

module.exports=function(source){
  const config=path.resolve(this.rootContext,".pages.yml")
  this.addDependency(config)
  const file=path.relative(this.rootContext,this.resourcePath).split(path.sep).join("/")
  const editor=parse(fs.readFileSync(config,"utf8")).content.find(entry=>entry.path===file)
  const data=frontmatter(source)
  validate(data,editor.fields,file)
  if(editor.name==="projects"){
    const seen=new Set()
    for(const {slug,date} of data.projects){
      if(!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)||seen.has(slug))throw Error("Invalid or repeated project slug: "+slug)
      seen.add(slug)
      const parsed=new Date(date)
      if(!/^\d{4}(-\d{2}(-\d{2})?)?$/.test(date)||isNaN(parsed.getTime())||!parsed.toISOString().startsWith(date))
        throw Error("Invalid project date for "+slug+". Use YYYY, YYYY-MM or YYYY-MM-DD.")
    }
    // ISO dates sort chronologically. Keep CMS order when dates match.
    data.projects.sort((a,b)=>b.date.localeCompare(a.date))
  }
  return "export default "+JSON.stringify(data)
}
module.exports.frontmatter=frontmatter
