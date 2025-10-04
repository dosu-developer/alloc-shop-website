import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { cn } from "@/lib/utils"
import Header from "@/components/header"
import Chatbot from "@/components/chatbot"
import { AuthProvider } from "@/contexts/auth-context"
import { SidebarProvider } from "@/contexts/sidebar-context"
import SideNavbar from "@/components/side-navbar"
import MainContent from "@/components/main-content"
import { Toaster } from "@/components/ui/sonner"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Alloc Shop - Premium Solutions",
  description: "프리미엄 프로그램, 외주 개발, 그리고 전문 강의까지. 당신의 아이디어를 현실로 만듭니다.",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ko" className="dark">
      <body className={cn("min-h-screen bg-background font-sans antialiased", inter.className)}>
        <AuthProvider>
          <SidebarProvider>
            <div className="relative flex min-h-screen">
              <SideNavbar />
              <MainContent>
                <Header />
                {children}
                <Chatbot />
              </MainContent>
            </div>
          </SidebarProvider>
        </AuthProvider>
        <Toaster />
      </body>
    </html>
  )
}
