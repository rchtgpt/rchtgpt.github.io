import { collection } from "../books"

export const dynamic = "force-static"

// The deployment sync uses the exact resolved works rendered by this build.
export function GET() {
  return Response.json(collection.map(({work_id,title})=>({work_id,title})))
}
