"use client"

import type React from "react"
import { useSidebar } from "@/contexts/sidebar-context"
import { cn } from "@/lib/utils"

export default function MainContent({ children }: { children: React.ReactNode }) {
  const { isCollapsed } = useSidebar()
  return (
    <main className={cn("flex-1 w-full transition-all duration-300", isCollapsed ? "md:pl-20" : "md:pl-72")}>
      {children}
    </main>
  )
}
