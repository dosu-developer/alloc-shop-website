"use client"

import { motion, type Variants } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ArrowRight,
  Zap,
  Award,
  BookOpen,
  Megaphone,
  Star,
  MessagesSquare,
  HelpCircle,
  ShoppingCart,
  DollarSign,
} from "lucide-react"
import Link from "next/link"
import type React from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { AnimatedChargeButton } from "@/components/animated-charge-button"

const topProducts = [
  { rank: 1, name: "Alloc Optimizer Pro", category: "시스템 유틸리티" },
  { rank: 2, name: "Secure Guard VPN", category: "보안" },
  { rank: 3, name: "Project Alpha", category: "외주" },
  { rank: 4, name: "Chrono Macro Suite", category: "게임 매크로" },
  { rank: 5, name: "System Monitor Widget", category: "시스템 유틸리티" },
  { rank: 6, name: "Project Gamma", category: "외주" },
  { rank: 7, name: "Data-Driven Dashboard", category: "외주" },
  { rank: 8, name: "Alloc Firewall", category: "보안" },
  { rank: 9, name: "Quick-Deploy Server Kit", category: "시스템 유틸리티" },
  { rank: 10, name: "Stealth Mode VPN", category: "보안" },
]

const topLectures = [
  { rank: 1, name: "React & Next.js 마스터클래스", category: "프론트엔드" },
  { rank: 2, name: "Game Hacking & RE", category: "보안" },
  { rank: 3, name: "C#/.NET 고급 프로그래밍", category: "백엔드" },
  { rank: 4, name: "UI/UX 인터랙션 디자인", category: "디자인" },
  { rank: 5, name: "Python 자동화 A-Z", category: "유틸리티" },
  { rank: 6, name: "데이터베이스 설계 및 최적화", category: "백엔드" },
  { rank: 7, name: "AWS 클라우드 아키텍처", category: "데브옵스" },
  { rank: 8, name: "정보보안 전문가 과정", category: "보안" },
  { rank: 9, name: "Figma 프로토타이핑 실무", category: "디자인" },
  { rank: 10, name: "알고리즘 및 자료구조", category: "CS" },
]

const notices = [
  { id: 1, title: "서버 점검 안내 (08/01 02:00 ~ 04:00)", date: "2024-07-31" },
  { id: 2, title: "Alloc Optimizer v2.5 업데이트", date: "2024-07-30" },
  { id: 3, title: "개인정보처리방침 개정 안내", date: "2024-07-28" },
  { id: 4, title: "신규 강의 '게임 해킹 및 RE' 오픈!", date: "2024-07-25" },
  { id: 5, title: "여름맞이 할인 이벤트 종료 안내", date: "2024-07-22" },
]

const purchaseLog = [
  { id: 1, user: "사용자***1", item: "Secure Guard VPN", price: 89000, time: "방금 전" },
  { id: 2, user: "사용자***2", item: "React & Next.js 마스터클래스", price: 150000, time: "1분 전" },
  { id: 3, user: "사용자***3", item: "Alloc Optimizer Pro", price: 49000, time: "3분 전" },
  { id: 4, user: "사용자***4", item: "C#/.NET 고급 프로그래밍", price: 120000, time: "5분 전" },
  { id: 5, user: "사용자***5", item: "UI/UX 인터랙션 디자인", price: 90000, time: "8분 전" },
]

const chargeLog = [
  { id: 1, user: "사용자***A", amount: 50000, time: "방금 전" },
  { id: 2, user: "사용자***B", amount: 100000, time: "2분 전" },
  { id: 3, user: "사용자***C", amount: 30000, time: "4분 전" },
  { id: 4, user: "사용자***D", amount: 10000, time: "7분 전" },
  { id: 5, user: "사용자***E", amount: 50000, time: "10분 전" },
]

const communityPosts = {
  reviews: [
    { id: 1, title: "Optimizer Pro 정말 최고네요!", user: "Alloc팬", avatar: "/placeholder.svg?width=40&height=40" },
    { id: 2, title: "강의 퀄리티가 남다릅니다.", user: "열공모드", avatar: "/placeholder.svg?width=40&height=40" },
    { id: 3, title: "VPN 속도 만족스럽습니다.", user: "스피디", avatar: "/placeholder.svg?width=40&height=40" },
  ],
  community: [
    { id: 1, title: "C# 스터디원 구합니다.", user: "개발꿈나무", avatar: "/placeholder.svg?width=40&height=40" },
    { id: 2, title: "Next.js 15 마이그레이션 후기", user: "Next사랑", avatar: "/placeholder.svg?width=40&height=40" },
    { id: 3, title: "다들 어떤 IDE 사용하시나요?", user: "코딩툴", avatar: "/placeholder.svg?width=40&height=40" },
  ],
  qna: [
    {
      id: 1,
      title: "강의 환불 규정이 어떻게 되나요?",
      user: "궁금해요",
      avatar: "/placeholder.svg?width=40&height=40",
    },
    { id: 2, title: "Enterprise 플랜 문의", user: "대표님", avatar: "/placeholder.svg?width=40&height=40" },
    { id: 3, title: "결제 오류가 발생했습니다.", user: "도와주세요", avatar: "/placeholder.svg?width=40&height=40" },
  ],
}

const RealtimeLogList = ({
  title,
  description,
  items,
  icon: Icon,
  type,
}: {
  title: string
  description: string
  items: Array<any>
  icon: React.ElementType
  type: "product" | "lecture" | "purchase" | "charge"
}) => {
  const renderItem = (item: any) => {
    switch (type) {
      case "product":
      case "lecture":
        return (
          <>
            <div className="bg-background/80 text-primary font-bold text-lg rounded-md w-10 h-10 flex items-center justify-center border border-primary/50 flex-shrink-0">
              {item.rank}
            </div>
            <div className="flex-grow overflow-hidden min-w-0">
              <p className="text-sm font-bold truncate">{item.name}</p>
              <p className="text-xs text-muted-foreground">{item.category}</p>
            </div>
            <Button size="icon" variant="ghost" className="flex-shrink-0">
              <ArrowRight className="h-4 w-4" />
            </Button>
          </>
        )
      case "purchase":
        return (
          <div className="flex items-center gap-3 w-full text-sm">
            <ShoppingCart className="h-5 w-5 text-primary flex-shrink-0" />
            <p className="flex-1 truncate min-w-0">
              <span className="font-semibold text-foreground">{item.user}</span>님이{" "}
              <span className="font-medium text-primary/90">{item.item}</span>을(를) 구매하였습니다.
            </p>
            <span className="font-bold text-foreground">₩{item.price.toLocaleString()}</span>
            <span className="text-xs text-muted-foreground w-16 text-right flex-shrink-0">{item.time}</span>
          </div>
        )
      case "charge":
        return (
          <div className="flex items-center gap-3 w-full text-sm">
            <DollarSign className="h-5 w-5 text-green-500 flex-shrink-0" />
            <p className="flex-1 truncate min-w-0">
              <span className="font-semibold text-foreground">{item.user}</span>님이 포인트를 충전하였습니다.
            </p>
            <span className="font-bold text-green-400">+₩{item.amount.toLocaleString()}</span>
            <span className="text-xs text-muted-foreground w-16 text-right flex-shrink-0">{item.time}</span>
          </div>
        )
    }
  }

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5 }}
        className="mb-12 text-center"
      >
        <Icon className="mx-auto h-12 w-12 text-primary" />
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mt-4">{title}</h2>
        <p className="mx-auto mt-4 max-w-[700px] text-muted-foreground md:text-xl">{description}</p>
      </motion.div>
      <div className="relative h-[450px] w-full max-w-lg mx-auto overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)]">
        <div className="absolute inset-0 animate-marquee-y">
          <div className="space-y-4 pb-4">
            {items.map((item, index) => (
              <Card
                key={index}
                className="w-full h-20 overflow-hidden bg-card/50 backdrop-blur-sm border border-border/50"
              >
                <div className="flex items-center gap-4 p-3 h-full">{renderItem(item)}</div>
              </Card>
            ))}
          </div>
          <div className="space-y-4 pb-4">
            {items.map((item, index) => (
              <Card
                key={`${index}-clone`}
                className="w-full h-20 overflow-hidden bg-card/50 backdrop-blur-sm border border-border/50"
              >
                <div className="flex items-center gap-4 p-3 h-full">{renderItem(item)}</div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

const HomeSectionCard = ({
  icon: Icon,
  title,
  href,
  children,
  className,
  hideArrow,
}: {
  icon: React.ElementType
  title: string
  href?: string
  children: React.ReactNode
  className?: string
  hideArrow?: boolean
}) => (
  <Card className={`bg-card/50 backdrop-blur-sm border border-border/50 h-full flex flex-col ${className}`}>
    <CardHeader className="flex flex-row items-center justify-between">
      <div className="flex items-center gap-3">
        <Icon className="h-6 w-6 text-primary" />
        <CardTitle>{title}</CardTitle>
      </div>
      {!hideArrow && href && (
        <Link href={href} passHref>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      )}
    </CardHeader>
    <CardContent className="flex-1">{children}</CardContent>
  </Card>
)

export default function HomePage() {
  const headlineText = "첫 충전 10% 보너스!".split("")
  const containerVariants = {
    animate: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  }
  const letterVariants: Variants = {
    initial: { y: 0, opacity: 0 },
    animate: (i: number) => ({
      y: [0, -15, 0],
      opacity: 1,
      transition: {
        delay: i * 0.05,
        duration: 1.5,
        repeat: Number.POSITIVE_INFINITY,
        repeatType: "loop",
        ease: "easeInOut",
      },
    }),
  }

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <main className="flex-1 pt-20">
        {/* First Charge Bonus Section */}
        <section className="relative w-full py-20 md:py-32 overflow-hidden">
          <div
            className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-background"
            style={{
              maskImage: "radial-gradient(ellipse 80% 50% at 50% 50%, black 0%, transparent 100%)",
            }}
          ></div>
          <div className="container mx-auto px-4 md:px-6 text-center relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              <Zap className="mx-auto h-16 w-16 text-primary animate-pulse" />
              <motion.h1
                variants={containerVariants}
                initial="initial"
                animate="animate"
                className="text-4xl md:text-6xl font-extrabold tracking-tighter mt-4 flex justify-center"
              >
                {headlineText.map((letter, index) => (
                  <motion.span
                    key={index}
                    custom={index}
                    variants={letterVariants}
                    className="bg-gradient-to-r from-primary via-purple-400 to-accent bg-clip-text text-transparent"
                    style={{ textShadow: "0 0 30px hsl(var(--primary) / 0.5)" }}
                  >
                    {letter === " " ? "\u00A0" : letter}
                  </motion.span>
                ))}
              </motion.h1>
              <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
                지금 바로 Alloc Pay에 충전하고 모든 유료 콘텐츠에 사용할 수 있는 10% 추가 보너스를 받으세요.
              </p>
              <AnimatedChargeButton />
            </motion.div>
          </div>
        </section>

        {/* Realtime Info Section */}
        <section className="w-full py-20 md:py-32 bg-card/20 border-t-2 border-background">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-24">
              <RealtimeLogList
                title="실시간 인기 제품 TOP 10"
                description="Alloc Shop에서 가장 사랑받는 제품들입니다."
                items={topProducts}
                icon={Award}
                type="product"
              />
              <RealtimeLogList
                title="실시간 인기 강의 TOP 10"
                description="가장 많은 수강생이 선택한 강의 목록입니다."
                items={topLectures}
                icon={BookOpen}
                type="lecture"
              />
              <RealtimeLogList
                title="실시간 구매 내역"
                description="다른 사용자들이 지금 구매하고 있는 상품입니다."
                items={purchaseLog}
                icon={ShoppingCart}
                type="purchase"
              />
              <RealtimeLogList
                title="실시간 충전 내역"
                description="Alloc Pay 포인트가 실시간으로 충전되고 있습니다."
                items={chargeLog}
                icon={DollarSign}
                type="charge"
              />
            </div>
          </div>
        </section>

        {/* Community & Info Section */}
        <section className="w-full py-20 md:py-32 bg-card/20 border-t-2 border-background">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
                <HomeSectionCard icon={Megaphone} title="공지사항" href="/notices" className="md:col-span-2">
                  <ul className="space-y-3">
                    {notices.map((notice) => (
                      <li key={notice.id} className="flex justify-between items-center">
                        <span className="truncate flex-1 pr-4">{notice.title}</span>
                        <span className="text-xs text-muted-foreground">{notice.date}</span>
                      </li>
                    ))}
                  </ul>
                </HomeSectionCard>
                <HomeSectionCard icon={MessagesSquare} title="자유게시판" href="/community">
                  <ul className="space-y-3">
                    {communityPosts.community.map((post) => (
                      <li key={post.id} className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={post.avatar || "/placeholder.svg"} />
                          <AvatarFallback>{post.user.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <span className="truncate flex-1">{post.title}</span>
                        <span className="text-xs text-muted-foreground">{post.user}</span>
                      </li>
                    ))}
                  </ul>
                </HomeSectionCard>
                <HomeSectionCard icon={Star} title="구매후기" href="/reviews">
                  <ul className="space-y-3">
                    {communityPosts.reviews.map((post) => (
                      <li key={post.id} className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={post.avatar || "/placeholder.svg"} />
                          <AvatarFallback>{post.user.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <span className="truncate flex-1">{post.title}</span>
                        <span className="text-xs text-muted-foreground">{post.user}</span>
                      </li>
                    ))}
                  </ul>
                </HomeSectionCard>
              </div>
              <div className="grid grid-cols-1 gap-8" style={{ gridTemplateRows: "auto 1fr" }}>
                <HomeSectionCard icon={HelpCircle} title="Q&A" href="/qna">
                  <ul className="space-y-3">
                    {communityPosts.qna.map((post) => (
                      <li key={post.id} className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={post.avatar || "/placeholder.svg"} />
                          <AvatarFallback>{post.user.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <span className="truncate flex-1">{post.title}</span>
                        <span className="text-xs text-muted-foreground">{post.user}</span>
                      </li>
                    ))}
                  </ul>
                </HomeSectionCard>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
