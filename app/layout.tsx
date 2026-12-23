import site from "../content/site.md"
import "./globals.css"
import { Analytics } from "@vercel/analytics/next"

export const metadata = {
  title: site.title,
  description: site.description
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}{process.env.VERCEL && <Analytics />}</body></html>
}
