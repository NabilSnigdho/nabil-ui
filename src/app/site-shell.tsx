"use client"

import * as React from "react"
import { IconMoonStars, IconSunHigh, IconSunMoon } from "@tabler/icons-react"
import { useTheme } from "next-themes"
import Link from "next/link"
import { usePathname } from "next/navigation"

import { Button } from "@/src/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/src/components/ui/dropdown-menu"
import {
  Sidebar,
  SidebarContent,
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
} from "@/src/components/ui/sidebar"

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
        <ModeToggle className="ml-auto" />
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
    </Sidebar>
  )
}

const THEMES = [
  { value: "light", label: "Light", Icon: IconSunHigh },
  { value: "dark", label: "Dark", Icon: IconMoonStars },
  { value: "system", label: "System", Icon: IconSunMoon },
] as const

function ModeToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme()
  // theme is unknown during SSR/static export; show System until hydrated.
  const mounted = React.useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  )
  const { Icon } = THEMES.find((t) => mounted && t.value === theme) ?? THEMES[2]

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<Button variant="ghost" size="icon" className={className} />}
      >
        <Icon className="size-4" />
        <span className="sr-only">Toggle theme</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-40">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Theme</DropdownMenuLabel>
          <DropdownMenuRadioGroup value={theme} onValueChange={setTheme}>
            {THEMES.map(({ value, label, Icon }) => (
              <DropdownMenuRadioItem key={value} value={value}>
                <Icon />
                {label}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
