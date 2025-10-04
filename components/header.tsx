"use client"
import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useAuth } from "@/contexts/auth-context"
import { useSidebar } from "@/contexts/sidebar-context"
import { motion, AnimatePresence } from "framer-motion"

const dissolveVariant = {
  initial: { opacity: 0, filter: "blur(4px)" },
  animate: { opacity: 1, filter: "blur(0px)" },
  exit: { opacity: 0, filter: "blur(4px)" },
  transition: { duration: 0.5, ease: "easeInOut" },
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const { isLoggedIn, logout } = useAuth()
  const { isCollapsed } = useSidebar()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navItems = [
    { name: "홈", href: "/" },
    { name: "소개", href: "/about" },
    { name: "플랜", href: "/pricing" },
    { name: "제품", href: "/products" },
    { name: "강의", href: "/lectures" },
    { name: "충전", href: "/charge" },
  ]

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-300",
        scrolled ? "bg-background/80 backdrop-blur-lg border-b border-border/50" : "bg-transparent",
        isCollapsed ? "md:pl-20" : "md:pl-72",
      )}
    >
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-3">
          {/* This part is intentionally left empty to not overlap with the sidebar toggle button */}
        </div>

        <nav className="hidden items-center gap-1 rounded-full bg-secondary/50 px-3 py-2 md:flex">
          {navItems.map((item) => (
            <Link key={item.name} href={item.href} passHref>
              <Button variant="ghost" className="text-muted-foreground hover:text-foreground text-sm h-8">
                {item.name}
              </Button>
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <AnimatePresence mode="wait">
            {isLoggedIn ? (
              <motion.div key="user-buttons" {...dissolveVariant} className="flex items-center gap-4">
                <Link href="/mypage" passHref>
                  <Button variant="ghost" size="sm">
                    마이페이지
                  </Button>
                </Link>
                <Button
                  size="sm"
                  className="bg-primary hover:bg-primary/90 shadow-lg shadow-primary/30"
                  onClick={logout}
                >
                  로그아웃
                </Button>
              </motion.div>
            ) : (
              <motion.div key="guest-buttons" {...dissolveVariant} className="flex items-center gap-4">
                <Link href="/auth/login" passHref>
                  <Button variant="ghost" size="sm">
                    로그인
                  </Button>
                </Link>
                <Link href="/auth/register" passHref>
                  <Button size="sm" className="bg-primary hover:bg-primary/90 shadow-lg shadow-primary/30">
                    회원가입
                  </Button>
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  )
}
