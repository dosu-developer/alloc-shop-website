"use client"

import type React from "react"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { useSidebar } from "@/contexts/sidebar-context"
import {
  Home,
  Info,
  CreditCard,
  Package,
  BookOpen,
  Megaphone,
  Star,
  MessagesSquare,
  HelpCircle,
  FileArchive,
  Headset,
  PanelLeftClose,
  PanelLeftOpen,
  UserCircle,
  DollarSign,
  LogIn,
  History,
  ShoppingCart,
  Crown,
  Users,
  Calendar,
  CalendarDays,
  CalendarCheck,
  LogOut,
} from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { motion, AnimatePresence } from "framer-motion"
import { Separator } from "@/components/ui/separator"
import { AnimatedLogo } from "./animated-logo"

const mainNavItems = [
  { name: "홈", href: "/", icon: Home },
  { name: "소개", href: "/about", icon: Info },
  { name: "플랜", href: "/pricing", icon: CreditCard },
  { name: "제품", href: "/products", icon: Package },
  { name: "강의", href: "/lectures", icon: BookOpen },
]

const communityNavItems = [
  { name: "공지사항", href: "/notices", icon: Megaphone },
  { name: "구매후기", href: "/reviews", icon: Star },
  { name: "자유게시판", href: "/community", icon: MessagesSquare },
  { name: "Q&A", href: "/qna", icon: HelpCircle },
]

const supportNavItems = [
  { name: "제품 파일함", href: "/product-files", icon: FileArchive },
  { name: "텔레그램 문의", href: "/telegram-support", icon: Headset },
  { name: "텔레그램 공지", href: "/telegram-notices", icon: Megaphone },
  { name: "원격 지원", href: "/remote-support", icon: Headset },
]

const visitorStats = [
  { name: "총 방문자", count: "482,991", icon: Users, size: "text-lg" },
  { name: "월간 방문자", count: "32,812", icon: Calendar, size: "text-base" },
  { name: "주간 방문자", count: "8,192", icon: CalendarDays, size: "text-sm" },
  { name: "일간 방문자", count: "1,234", icon: CalendarCheck, size: "text-xs" },
]

const dissolveVariant = {
  initial: { opacity: 0, filter: "blur(8px)", scale: 0.95 },
  animate: { opacity: 1, filter: "blur(0px)", scale: 1 },
  exit: { opacity: 0, filter: "blur(8px)", scale: 0.95 },
  transition: { duration: 0.4, ease: "easeInOut" },
}

const NavSection = ({
  title,
  items,
  isCollapsed,
  pathname,
}: {
  title: string
  items: { name: string; href: string; icon: React.ElementType }[]
  isCollapsed: boolean
  pathname: string
}) => (
  <nav className="space-y-1">
    <AnimatePresence>
      {!isCollapsed && (
        <motion.h2
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -10 }}
          transition={{ duration: 0.3 }}
          className="px-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider"
        >
          {title}
        </motion.h2>
      )}
    </AnimatePresence>
    {items.map((item) => (
      <Link key={item.name} href={item.href} passHref>
        <Button
          variant={pathname === item.href ? "secondary" : "ghost"}
          className={cn("w-full justify-start", isCollapsed && "justify-center h-11 w-11")}
          title={isCollapsed ? item.name : ""}
        >
          <item.icon className={cn("h-5 w-5", !isCollapsed && "mr-3")} />
          {!isCollapsed && item.name}
        </Button>
      </Link>
    ))}
  </nav>
)

export default function SideNavbar() {
  const { isLoggedIn, user, logout } = useAuth()
  const { isCollapsed, toggleSidebar } = useSidebar()
  const pathname = usePathname()

  return (
    <div
      className={cn(
        "hidden md:flex h-screen flex-col fixed inset-y-0 z-50 bg-background border-r border-border/50 transition-all duration-300",
        isCollapsed ? "w-20" : "w-72",
      )}
    >
      <div className="flex items-center justify-between h-20 p-4 border-b border-border/50">
        <AnimatePresence>
          {!isCollapsed && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-3"
            >
              <Link href="/" className="flex items-center gap-3">
                <AnimatedLogo width={40} height={40} />
                <h1 className="text-xl font-bold text-foreground">Alloc Shop</h1>
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
        <Button variant="ghost" size="icon" onClick={toggleSidebar}>
          {isCollapsed ? <PanelLeftOpen className="h-5 w-5" /> : <PanelLeftClose className="h-5 w-5" />}
        </Button>
      </div>

      <div className="flex flex-col flex-grow p-2 space-y-4 overflow-y-auto">
        <AnimatePresence mode="wait">
          {isLoggedIn && user ? (
            <motion.div key="user-panel" {...dissolveVariant} className="space-y-4 p-2">
              <Link
                href="/mypage"
                className={cn(
                  "flex items-center gap-4 p-2 rounded-lg hover:bg-secondary",
                  isCollapsed && "justify-center",
                )}
              >
                <Avatar className="h-12 w-12">
                  <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                  <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                </Avatar>
                {!isCollapsed && (
                  <div>
                    <p className="font-semibold text-lg text-foreground">{user.name}</p>
                    <p className="text-sm text-muted-foreground">{user.email}</p>
                  </div>
                )}
              </Link>
              {!isCollapsed && (
                <div className="px-2 space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">보유 포인트</span>
                    <span className="font-semibold text-foreground">₩{user.balance.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">플랜</span>
                    <span className="font-semibold text-primary">{user.plan}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">등급</span>
                    {user.rank === "일반" ? (
                      <span className="font-semibold text-foreground">{user.rank}</span>
                    ) : (
                      <div className="flex items-center gap-1 font-semibold text-amber-400">
                        <Crown className="h-4 w-4" />
                        <span>{user.rank}</span>
                      </div>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <Link href="/payment-history" passHref>
                      <Button variant="outline" size="sm" className="w-full h-9 bg-transparent" title="결제 내역">
                        <History className="h-4 w-4" />
                      </Button>
                    </Link>
                    <Link href="/purchase-history" passHref>
                      <Button variant="outline" size="sm" className="w-full h-9 bg-transparent" title="구매 내역">
                        <ShoppingCart className="h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                  <Link href="/charge" passHref className="mt-2 block">
                    <Button className="w-full" size="sm">
                      <DollarSign className="mr-2 h-4 w-4" />
                      충전하기
                    </Button>
                  </Link>
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div key="guest-panel" {...dissolveVariant} className="space-y-4 p-2">
              <div className={cn("flex items-center gap-4 p-2", isCollapsed && "justify-center")}>
                <Avatar className="h-12 w-12">
                  <UserCircle className="w-full h-full text-muted-foreground" />
                </Avatar>
                {!isCollapsed && (
                  <div>
                    <p className="font-semibold text-lg text-foreground">방문자</p>
                    <p className="text-sm text-muted-foreground">로그인이 필요합니다</p>
                  </div>
                )}
              </div>
              {!isCollapsed && (
                <div className="px-2">
                  <Link href="/auth/login" passHref>
                    <Button className="w-full" size="sm">
                      <LogIn className="mr-2 h-4 w-4" />
                      로그인
                    </Button>
                  </Link>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        <Separator />
        <NavSection title="메인 메뉴" items={mainNavItems} isCollapsed={isCollapsed} pathname={pathname} />
        <Separator />
        <NavSection title="커뮤니티" items={communityNavItems} isCollapsed={isCollapsed} pathname={pathname} />

        <AnimatePresence>
          {isLoggedIn && (
            <motion.div
              key="support-nav"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-4"
            >
              <Separator />
              <NavSection title="고객 지원" items={supportNavItems} isCollapsed={isCollapsed} pathname={pathname} />
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-auto space-y-2">
          <Separator />
          <div className={cn("p-2 text-muted-foreground", isCollapsed ? "space-y-2" : "space-y-1")}>
            {visitorStats.map((stat) => (
              <div
                key={stat.name}
                className={cn("flex items-center gap-2", isCollapsed ? "justify-center" : "")}
                title={`${stat.name}: ${stat.count}`}
              >
                <stat.icon className="h-4 w-4 flex-shrink-0" />
                {!isCollapsed && (
                  <div className="flex items-baseline justify-between w-full">
                    <span className="text-xs">{stat.name}</span>
                    <span className={cn(stat.size, "font-bold text-foreground")}>{stat.count}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
          <AnimatePresence>
            {isLoggedIn && (
              <motion.div key="logout-button" {...dissolveVariant} className="p-2">
                <Button
                  variant="ghost"
                  className={cn("w-full justify-start", isCollapsed && "justify-center h-11 w-11")}
                  onClick={logout}
                  title={isCollapsed ? "로그아웃" : ""}
                >
                  <LogOut className={cn("h-5 w-5", !isCollapsed && "mr-3")} />
                  {!isCollapsed && "로그아웃"}
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
