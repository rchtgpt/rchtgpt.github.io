import site from "../content/site.md"
import "./globals.css"
import "./projects.css"
import { Analytics } from "@vercel/analytics/next"
import PortfolioAnalytics from "./Analytics"

const preview = "https://rchtgpt.github.io/portfolio-preview.png"

export const viewport = { colorScheme: "only light", themeColor: "#ffffff" }

export const metadata = {
  other: { "darkreader-lock": "" },
  title: site.title,
  description: site.description,
  openGraph: {
    title: site.title,
    description: site.description,
    type: "website",
    images: [{
      url: preview,
      width: 1200,
      height: 630,
      type: "image/png",
      alt: "hey, i’m rachit. A little illustrated Rachit stands on the period above the New York skyline."
    }]
  },
  twitter: { card: "summary_large_image", images: [preview] }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}<PortfolioAnalytics/>{process.env.VERCEL && <Analytics />}</body></html>
}
