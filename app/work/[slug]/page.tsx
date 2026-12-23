import catalog from "../../../content/projects.md"
import {ProjectPage} from "../../Projects"
import {notFound} from "next/navigation"

export function generateStaticParams(){
  return catalog.projects.map(({slug})=>({slug}))
}

type Props={params:Promise<{slug:string}>}

export async function generateMetadata({params}:Props){
  const {slug}=await params
  const p=catalog.projects.find(entry=>entry.slug===slug)
  if(!p)notFound()
  const title=p.name+" — Rachit Gupta"
  const images=["https://rchtgpt.github.io"+p.image]
  return {title,description:p.description,openGraph:{title,description:p.description,images},
    twitter:{card:"summary_large_image",images}}
}

export default async function Work({params}:Props){
  return <ProjectPage slug={(await params).slug}/>
}
