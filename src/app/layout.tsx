import type { Metadata } from "next"
import { ThemeProvider } from "next-themes"
import { Outfit } from "next/font/google"

import "../styles.css"
import { cn } from "@/src/lib/utils"
import { TooltipProvider } from "@/src/components/ui/tooltip"

import { SiteShell } from "./site-shell"

const outfit = Outfit({ subsets: ["latin"], variable: "--font-sans" })

export const metadata: Metadata = {
  title: {
    default: "UI - nabilSnigdho",
    template: "%s · UI - nabilSnigdho",
  },
  description: "A small collection of components built on top of shadcn/ui",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    // The dark class lives on <html> so portals pick it up too.
    <html
      lang="en"
      className={cn("font-sans", outfit.variable)}
      suppressHydrationWarning
    >
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <TooltipProvider>
            <SiteShell>{children}</SiteShell>
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
