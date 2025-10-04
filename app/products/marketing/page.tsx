"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Database, BrainCircuit, TrendingUp, ArrowRight } from "lucide-react"

const features = [
  {
    icon: BrainCircuit,
    title: "LLM 기반 '황금 키워드' 추출",
    description:
      "대규모 언어 모델(LLM)과 정교한 데이터 파이프라인을 통해 시장의 최신 트렌드와 잠재 고객의 검색 의도를 분석합니다. 경쟁 강도와 검색량을 종합하여 가장 가치 있는 '황금 키워드'를 자동으로 식별하고 제안합니다.",
  },
  {
    icon: Database,
    title: "AI 기반 콘텐츠 자동 생성 및 포스팅",
    description:
      "추출된 키워드를 기반으로 SEO에 완벽하게 최적화된 고품질 블로그 포스트를 AI가 자동으로 생성합니다. 네이버 블로그, 티스토리 등 주요 플랫폼에 예약 발행하여 마케팅 효율을 극대화합니다.",
  },
  {
    icon: TrendingUp,
    title: "실시간 성과 분석 및 최적화",
    description:
      "직관적인 대시보드를 통해 각 콘텐츠의 성과를 실시간으로 추적하고 분석합니다. AI가 성과 데이터를 기반으로 다음 콘텐츠 전략을 추천하여 지속적인 마케팅 성과 개선을 유도합니다.",
  },
]

export default function MarketingProgramPage() {
  return (
    <main className="flex min-h-screen flex-col items-center pt-24 bg-background">
      <div className="container mx-auto px-4 md:px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl bg-gradient-to-r from-primary via-purple-400 to-accent bg-clip-text text-transparent">
            AI 마케팅 자동화 솔루션
          </h1>
          <p className="mx-auto mt-4 max-w-[800px] text-muted-foreground md:text-xl">
            Alloc Shop의 독자적인 AI 기술로 당신의 비즈니스 성장을 자동화하세요. 콘텐츠 생성부터 성과 분석까지, 모든
            것을 하나의 플랫폼에서 해결합니다.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7 }}
            className="relative h-96 w-full"
          >
            <Image
              src="/abstract-marketing-dashboard.png"
              alt="마케팅 프로그램 대시보드"
              layout="fill"
              objectFit="contain"
              className="rounded-lg"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-3xl font-bold mb-4">왜 Alloc Shop인가?</h2>
            <p className="text-muted-foreground mb-6">
              단순한 자동화를 넘어, 데이터에 기반한 지능적인 의사결정을 지원합니다. 경쟁사보다 한발 앞서 시장을
              선점하고, 잠재 고객을 충성 고객으로 전환시키세요.
            </p>
            <Button size="lg" className="group">
              솔루션 도입 문의 <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </motion.div>
        </div>

        <div className="space-y-16">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex flex-col md:flex-row items-center gap-8"
            >
              <div className="bg-primary/10 p-4 rounded-full">
                <feature.icon className="h-10 w-10 text-primary" />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-2xl font-bold">{feature.title}</h3>
                <p className="mt-2 text-muted-foreground">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  )
}
