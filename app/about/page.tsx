"use client"

import type React from "react"
import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ArrowRight,
  BrainCircuit,
  Database,
  TrendingUp,
  Target,
  Code,
  CheckCircle2,
  DollarSign,
  GraduationCap,
  Handshake,
  Wrench,
} from "lucide-react"
import { cn } from "@/lib/utils"
import ContactModal from "@/components/contact-modal"
import { AnimatedLogo } from "@/components/animated-logo"
import Image from "next/image"

const handleScrollTo = (id: string) => {
  const element = document.getElementById(id)
  if (element) {
    element.scrollIntoView({ behavior: "smooth" })
  }
}

const AuroraBackground = ({ children }: { children: React.ReactNode }) => (
  <div className="relative w-full">
    <div
      className={cn(
        "absolute inset-0 overflow-hidden",
        "bg-background",
        "[--aurora:repeating-linear-gradient(100deg,var(--primary)_10%,var(--primary)_20%,var(--purple-300)_30%,var(--blue-300)_40%,var(--primary)_50%)]",
        "[background-image:var(--aurora)]",
        "bg-[length:200%_200%] bg-[0%_0%] animate-aurora",
        "after:absolute after:inset-0 after:bg-[radial-gradient(ellipse_at_center,transparent_60%,var(--background)_80%)]",
      )}
    ></div>
    <div className="relative z-10">{children}</div>
  </div>
)

const HeroSection = ({ onContactClick }: { onContactClick: () => void }) => (
  <section className="relative flex h-screen w-full items-center justify-center overflow-hidden">
    <AuroraBackground>
      <div className="flex h-screen flex-col items-center justify-center text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: -50, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <AnimatedLogo width={180} height={180} className="mb-6" />
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-5xl font-extrabold tracking-tight text-foreground sm:text-6xl md:text-7xl"
          style={{ textShadow: "0 0 25px hsl(var(--primary))" }}
        >
          Alloc Shop
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="mt-4 max-w-2xl text-lg text-muted-foreground md:text-xl"
        >
          프리미엄 프로그램, 외주 개발, 그리고 전문 강의까지. 당신의 아이디어를 현실로 만듭니다.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="mt-8 flex flex-wrap justify-center gap-4"
        >
          <Button size="lg" className="group" onClick={() => handleScrollTo("features")}>
            서비스 둘러보기 <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Button>
          <Button variant="secondary" size="lg" onClick={onContactClick}>
            문의하기
          </Button>
        </motion.div>
      </div>
    </AuroraBackground>
  </section>
)

const WhyAllocShopSection = () => (
  <section id="why-alloc" className="w-full py-20 md:py-32 bg-card/20">
    <div className="container mx-auto px-4 md:px-6">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7 }}
        >
          <Code className="h-12 w-12 text-primary mb-4" />
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Why Alloc Shop?</h2>
          <p className="mt-4 text-muted-foreground md:text-xl">
            프로그래밍에서 <strong className="text-primary/90">`alloc`</strong>은 필요한 만큼의 메모리를 동적으로
            '할당'하는 핵심적인 행위입니다.
          </p>
          <p className="mt-4 text-muted-foreground md:text-xl">
            Alloc Shop은 바로 이 개념에서 출발합니다. 우리는 단순한 제품 판매를 넘어, 고객의 성공에{" "}
            <strong className="text-accent/90">가장 필요한 최적의 자원(기술, 지식, 솔루션)을 정밀하게 할당</strong>
            해드립니다. 당신의 비전이 최고의 성능을 발휘할 수 있도록, 우리는 가장 효율적인 메모리를 할당하는 개발자처럼
            움직입니다.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7 }}
          className="relative h-80 w-full"
        >
          <div className="absolute inset-0 bg-primary/10 rounded-2xl blur-2xl animate-pulse"></div>
          <Card className="relative h-full w-full bg-card/50 backdrop-blur-lg flex items-center justify-center p-8 rounded-2xl border-gradient">
            <p className="text-2xl font-bold text-center leading-relaxed">
              <span className="text-foreground">Your Vision</span>
              <span className="text-primary mx-4">+</span>
              <span className="text-foreground">Our Allocation</span>
              <span className="text-primary mx-4">=</span>
              <br />
              <span className="text-4xl bg-gradient-to-r from-primary via-purple-400 to-accent bg-clip-text text-transparent">
                Infinite Possibilities
              </span>
            </p>
          </Card>
        </motion.div>
      </div>
    </div>
  </section>
)

const features = [
  { icon: DollarSign, title: "프로그램 판매", description: "최적화된 고성능 프로그램을 합리적인 가격에 만나보세요." },
  { icon: Wrench, title: "외주 개발", description: "맞춤형 솔루션으로 당신의 비즈니스에 날개를 달아드립니다." },
  { icon: GraduationCap, title: "전문 강의", description: "실무 중심의 깊이 있는 강의로 전문성을 한 단계 높여보세요." },
  { icon: Handshake, title: "컨설팅 서비스", description: "프로젝트 기획부터 실행까지, 전문가가 함께합니다." },
]

const FeatureCard = ({
  icon: Icon,
  title,
  description,
  index,
}: {
  icon: React.ElementType
  title: string
  description: string
  index: number
}) => (
  <motion.div
    initial={{ opacity: 0, y: 50, scale: 0.9 }}
    whileInView={{ opacity: 1, y: 0, scale: 1 }}
    viewport={{ amount: 0.3 }}
    transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
    whileHover={{ y: -10, transition: { duration: 0.3 } }}
    className="w-full"
  >
    <Card className="h-full transform-gpu bg-card/50 backdrop-blur-sm transition-all duration-300 hover:bg-card hover:shadow-2xl hover:shadow-primary/20 border-gradient">
      <CardHeader className="flex flex-row items-center gap-4 pb-4">
        <div className="rounded-lg bg-primary/10 p-3">
          <Icon className="h-6 w-6 text-primary" />
        </div>
        <CardTitle className="text-xl">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  </motion.div>
)

const productItems = [
  {
    title: "Alloc Optimizer",
    category: "System Utility",
    description: "PC 성능을 극대화하는 자동 최적화 솔루션입니다.",
    features: ["실시간 시스템 모니터링", "원클릭 게임 부스트", "레지스트리 정리 및 최적화", "백그라운드 프로세스 관리"],
    image: "/program-login-design.jpg",
  },
  {
    title: "Secure Guard VPN",
    category: "Security",
    description: "강력한 암호화로 개인정보를 보호하는 VPN 서비스입니다.",
    features: ["AES-256 암호화", "No-Log 정책", "전 세계 50개국 서버", "멀티 디바이스 지원"],
    image: "/placeholder.svg?width=500&height=400",
  },
]

const ProductCard = ({
  title,
  category,
  description,
  features,
  image,
  index,
}: (typeof productItems)[0] & { index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ amount: 0.3 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="group relative"
    >
      <motion.div
        whileHover={{ scale: 1.03, transition: { duration: 0.3 } }}
        className="overflow-hidden rounded-2xl bg-card/50 backdrop-blur-lg border-gradient grid md:grid-cols-2 items-center transition-all duration-300 group-hover:shadow-2xl group-hover:shadow-primary/20"
      >
        <div className={cn("p-8 flex flex-col justify-center", index % 2 === 1 ? "md:col-start-2" : "")}>
          <span className="text-sm font-semibold text-primary">{category}</span>
          <h3 className="text-3xl font-bold mt-2 text-foreground">{title}</h3>
          <p className="mt-4 text-muted-foreground">{description}</p>
          <div className="mt-6 space-y-3">
            {features.map((feature, i) => (
              <div key={i} className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                <span className="text-foreground">{feature}</span>
              </div>
            ))}
          </div>
        </div>
        <div className={cn("h-64 md:h-full", index % 2 === 1 ? "md:col-start-1 row-start-1" : "")}>
          <Image
            src={image || "/placeholder.svg"}
            alt={title}
            width={500}
            height={400}
            className="w-full h-full object-cover"
          />
        </div>
      </motion.div>
    </motion.div>
  )
}

const MarketingSection = () => (
  <section id="marketing" className="w-full py-20 md:py-32">
    <div className="container mx-auto px-4 md:px-6">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <Target className="mx-auto h-12 w-12 text-primary" />
        <h2 className="mt-4 text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">AI 마케팅 자동화 솔루션</h2>
        <p className="mx-auto mt-4 max-w-[700px] text-muted-foreground md:text-xl">
          데이터는 답을 알고 있습니다. Alloc Shop의 AI는 그 답을 찾아 당신의 비즈니스를 성장시킵니다.
        </p>
      </motion.div>

      <div className="mt-16 grid md:grid-cols-12 gap-8 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7 }}
          className="md:col-span-5 relative h-96 w-full"
        >
          <Image
            src="/abstract-marketing-dashboard.png"
            alt="마케팅 프로그램 대시보드"
            layout="fill"
            objectFit="contain"
            className="rounded-lg"
          />
        </motion.div>
        <div className="md:col-span-7 space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="flex items-start gap-4">
              <div className="bg-primary/10 p-3 rounded-full mt-1">
                <BrainCircuit className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-bold">LLM 기반 '황금 키워드' 추출</h3>
                <p className="mt-1 text-muted-foreground">
                  대규모 언어 모델(LLM)과 정교한 데이터 파이프라인을 통해 시장의 최신 트렌드와 잠재 고객의 검색 의도를
                  분석합니다. <span className="text-primary font-semibold">경쟁 강도와 검색량을 종합</span>하여 가장
                  가치 있는 '황금 키워드'를 자동으로 식별하고 제안합니다.
                </p>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="flex items-start gap-4">
              <div className="bg-primary/10 p-3 rounded-full mt-1">
                <Database className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-bold">AI 기반 콘텐츠 자동 생성 및 포스팅</h3>
                <p className="mt-1 text-muted-foreground">
                  추출된 키워드를 기반으로 SEO에 완벽하게 최적화된 고품질 블로그 포스트를 AI가 자동으로 생성합니다.{" "}
                  <span className="text-primary font-semibold">네이버 블로그, 티스토리 등 주요 플랫폼</span>에 예약
                  발행하여 마케팅 효율을 극대화합니다.
                </p>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="flex items-start gap-4">
              <div className="bg-primary/10 p-3 rounded-full mt-1">
                <TrendingUp className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-bold">실시간 성과 분석 및 최적화</h3>
                <p className="mt-1 text-muted-foreground">
                  직관적인 대시보드를 통해 각 콘텐츠의 성과를 실시간으로 추적하고 분석합니다. AI가 성과 데이터를
                  기반으로 다음 콘텐츠 전략을 추천하여{" "}
                  <span className="text-primary font-semibold">지속적인 마케팅 성과 개선</span>을 유도합니다.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  </section>
)

const Starfield = () => {
  const stars = Array.from({ length: 150 }, (_, i) => ({
    id: i,
    size: Math.random() * 2.5 + 1,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    duration: Math.random() * 4 + 3,
    delay: Math.random() * 4,
  }))

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden -z-10">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-indigo-950/50 to-background" />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 70% 20%, hsl(var(--primary) / 0.15), transparent 50%), " +
            "radial-gradient(ellipse at 30% 80%, hsl(280, 100%, 80%, 0.15), transparent 50%)",
        }}
      />
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute rounded-full bg-white/90"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: [0, 1, 0], scale: 1 }}
          transition={{
            duration: star.duration,
            delay: star.delay,
            repeat: Number.POSITIVE_INFINITY,
            repeatType: "loop",
            ease: "easeInOut",
          }}
          style={{
            width: `${star.size}px`,
            height: `${star.size}px`,
            top: star.top,
            left: star.left,
          }}
        />
      ))}
    </div>
  )
}

const portfolioItems = [
  {
    title: "Project Alpha",
    description: "머신러닝 기반 데이터 분석 툴",
    image: "/placeholder.svg?width=400&height=300",
  },
  {
    title: "Project Beta",
    description: "실시간 멀티플레이어 게임 서버",
    image: "/placeholder.svg?width=400&height=300",
  },
  { title: "Project Gamma", description: "E-commerce 자동화 솔루션", image: "/placeholder.svg?width=400&height=300" },
  { title: "Project Delta", description: "보안 강화 인증 시스템", image: "/placeholder.svg?width=400&height=300" },
]

const PortfolioCard = ({
  title,
  description,
  image,
  index,
}: {
  title: string
  description: string
  image: string
  index: number
}) => (
  <motion.div
    initial={{ opacity: 0, filter: "blur(10px)", y: 50 }}
    whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
    viewport={{ amount: 0.3 }}
    transition={{ duration: 0.7, delay: index * 0.15, ease: "easeOut" }}
    className="group relative overflow-hidden rounded-lg"
  >
    <Image
      src={image || "/placeholder.svg"}
      alt={title}
      width={400}
      height={300}
      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
    <div className="absolute bottom-0 left-0 p-6">
      <h3 className="text-2xl font-bold text-white">{title}</h3>
      <p className="text-sm text-white/80 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        {description}
      </p>
    </div>
  </motion.div>
)

const Footer = () => (
  <footer id="contact" className="border-t border-border/50 bg-background">
    <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-8 text-center md:flex-row md:px-6">
      <div className="flex items-center gap-2">
        <AnimatedLogo width={24} height={24} />
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Alloc Shop. All rights reserved.
        </p>
      </div>
      <div className="flex gap-4">
        <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
          Privacy Policy
        </a>
        <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
          Terms of Service
        </a>
      </div>
    </div>
  </footer>
)

export default function AboutPage() {
  const [isContactModalOpen, setContactModalOpen] = useState(false)

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <ContactModal isOpen={isContactModalOpen} onOpenChange={setContactModalOpen} />
      <main className="flex-1">
        <HeroSection onContactClick={() => setContactModalOpen(true)} />
        <WhyAllocShopSection />

        <section id="features" className="w-full py-20 md:py-32">
          <div className="container mx-auto px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ amount: 0.5 }}
              transition={{ duration: 0.5 }}
              className="mb-12 text-center"
            >
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">핵심 서비스</h2>
              <p className="mx-auto mt-4 max-w-[700px] text-muted-foreground md:text-xl">
                Alloc Shop은 다음과 같은 전문 서비스를 제공합니다.
              </p>
            </motion.div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              {features.map((feature, i) => (
                <FeatureCard key={feature.title} {...feature} index={i} />
              ))}
            </div>
          </div>
        </section>

        <section id="products" className="w-full bg-card/30 py-20 md:py-32">
          <div className="container mx-auto px-4 md:px-6 space-y-16">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ amount: 0.5 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">대표 솔루션</h2>
              <p className="mx-auto mt-4 max-w-[700px] text-muted-foreground md:text-xl">
                혁신과 안정성을 모두 갖춘 Alloc Shop의 대표 제품 라인업입니다.
              </p>
            </motion.div>
            {productItems.map((item, i) => (
              <ProductCard key={item.title} {...item} index={i} />
            ))}
          </div>
        </section>

        <MarketingSection />

        <section id="design" className="relative w-full py-20 md:py-32 overflow-hidden">
          <Starfield />
          <div className="container relative mx-auto px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ amount: 0.5 }}
              transition={{ duration: 0.5 }}
              className="mb-16 text-center"
            >
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">디자인 철학</h2>
              <p className="mx-auto mt-4 max-w-[700px] text-muted-foreground md:text-xl">
                단순한 코드를 넘어, 기능과 미학이 조화된 사용자 경험을 설계합니다.
              </p>
            </motion.div>
            <div className="relative h-[500px] w-full flex items-center justify-center">
              <motion.div
                className="absolute w-full max-w-xs lg:max-w-sm"
                animate={{
                  transform: [
                    "translateY(0px) translateX(-40px) rotate(-8deg)",
                    "translateY(-20px) translateX(-20px) rotate(-10deg)",
                    "translateY(0px) translateX(-40px) rotate(-8deg)",
                  ],
                }}
                transition={{ duration: 15, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              >
                <div
                  className="p-4"
                  style={{ maskImage: "radial-gradient(circle at center, black 50%, transparent 100%)" }}
                >
                  <Card className="overflow-hidden border-0 bg-transparent shadow-2xl shadow-primary/30">
                    <Image
                      src="/program-login-design.jpg"
                      alt="Login Screen Design"
                      width={600}
                      height={450}
                      className="w-full"
                    />
                  </Card>
                </div>
              </motion.div>
              <motion.div
                className="absolute w-full max-w-xs lg:max-w-sm"
                animate={{
                  transform: [
                    "translateY(0px) translateX(40px) rotate(8deg)",
                    "translateY(20px) translateX(20px) rotate(10deg)",
                    "translateY(0px) translateX(40px) rotate(8deg)",
                  ],
                }}
                transition={{ duration: 18, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 0.5 }}
              >
                <div
                  className="p-4"
                  style={{ maskImage: "radial-gradient(circle at center, black 50%, transparent 100%)" }}
                >
                  <Card className="overflow-hidden border-0 bg-transparent shadow-2xl shadow-purple-500/30">
                    <Image
                      src="/program-settings-design.jpg"
                      alt="Settings Screen Design"
                      width={600}
                      height={450}
                      className="w-full"
                    />
                  </Card>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section id="portfolio" className="w-full bg-card/30 py-20 md:py-32">
          <div className="container mx-auto px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ amount: 0.5 }}
              transition={{ duration: 0.5 }}
              className="mb-12 text-center"
            >
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">구축 사례</h2>
              <p className="mx-auto mt-4 max-w-[700px] text-muted-foreground md:text-xl">
                다양한 산업 분야에서 성공적으로 수행한 프로젝트들을 만나보세요.
              </p>
            </motion.div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {portfolioItems.map((item, i) => (
                <PortfolioCard key={item.title} {...item} index={i} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
