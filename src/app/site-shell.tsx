"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@/registry/shadcn/base/ui/sidebar"

const STYLES = ["vega", "nova", "maia", "lyra", "mira", "luma", "sera", "rhea"]

const NAV = [
  {
    label: "Getting Started",
    items: [{ title: "Introduction", href: "/" }],
  },
  {
    label: "Components",
    items: [
      { title: "Multi-view Calendar", href: "/components/multi-view-calendar" },
    ],
  },
] as const

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    // Desktop: full-width header, then a sidebar pinned open below it (the
    // window scrolls the content, the sidebar scrolls on its own). Mobile:
    // the trigger opens the sidebar as a sheet.
    <SidebarProvider open className="flex-col [--header-height:--spacing(12)]">
      <header className="sticky top-0 z-20 flex h-(--header-height) items-center gap-2 border-b bg-background px-4">
        <SidebarTrigger className="md:hidden" />
        <Brand />
      </header>
      <div className="flex flex-1">
        <AppSidebar />
        <SidebarInset>
          <div className="p-6 md:p-8">{children}</div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}

function Brand() {
  const { setOpenMobile } = useSidebar()

  return (
    <Link
      href="/"
      className="flex items-center gap-2 text-base font-semibold"
      onClick={() => setOpenMobile(false)}
    >
      {/* ponytail: root path, prefix it if BASE_PATH comes back */}
      <img src="/icon.svg" alt="" className="size-6 rounded-sm" />
      UI - nabilSnigdho
    </Link>
  )
}

function AppSidebar() {
  const pathname = usePathname()
  const { setOpenMobile } = useSidebar()

  return (
    <Sidebar className="top-(--header-height) h-[calc(100svh-var(--header-height))]">
      <SidebarHeader className="px-4 py-3 md:hidden">
        <Brand />
      </SidebarHeader>
      <SidebarContent>
        {NAV.map((group) => (
          <SidebarGroup key={group.label}>
            <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      isActive={pathname === item.href}
                      render={<Link href={item.href} />}
                      onClick={() => setOpenMobile(false)}
                    >
                      {item.title}
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarFooter>
        <ThemeControls />
      </SidebarFooter>
    </Sidebar>
  )
}

function ThemeControls() {
  const [style, setStyle] = React.useState("nova")
  const [dark, setDark] = React.useState(false)

  React.useEffect(() => {
    const html = document.documentElement
    html.classList.remove(...STYLES.map((s) => `style-${s}`))
    html.classList.add(`style-${style}`)
    html.classList.toggle("dark", dark)
  }, [style, dark])

  return (
    <div className="flex flex-col gap-2 px-2 text-sm">
      <label className="flex items-center justify-between gap-2">
        Style
        <select
          className="rounded-md border bg-background px-2 py-1"
          value={style}
          onChange={(e) => setStyle(e.target.value)}
        >
          {STYLES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </label>
      <label className="flex items-center justify-between gap-2">
        Dark
        <input
          type="checkbox"
          checked={dark}
          onChange={(e) => setDark(e.target.checked)}
        />
      </label>
    </div>
  )
}
