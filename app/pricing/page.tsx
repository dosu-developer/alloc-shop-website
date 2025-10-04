"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Check, X, CheckCircle } from "lucide-react"
import { cn } from "@/lib/utils"
import ContactModal from "@/components/contact-modal"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"

const featuresList = [
  { id: "license", name: "PC 라이선스" },
  { id: "core_features", name: "핵심 기능 접근" },
  { id: "all_features", name: "모든 기능 접근" },
  { id: "support", name: "고객 지원" },
  { id: "updates", name: "업데이트" },
  { id: "beta_access", name: "베타 테스트 참여" },
  { id: "manager", name: "전담 매니저 지원" },
  { id: "custom_dev", name: "맞춤 기능 개발" },
]

type PlanName = "Basic" | "Premium" | "Professional" | "Enterprise"

const pricingPlans = [
  {
    name: "Basic",
    price: "Free",
    period: "",
    description: "필수 기능을 합리적인 가격에 시작하세요.",
    features: {
      license: "1 PC",
      core_features: true,
      all_features: false,
      support: "일반 지원",
      updates: "마이너",
      beta_access: false,
      manager: false,
      custom_dev: false,
    },
    isRecommended: false,
  },
  {
    name: "Premium",
    price: "₩69,000",
    period: "/ 영구",
    description: "더 많은 기능과 우선 지원을 경험하세요.",
    features: {
      license: "2 PC",
      core_features: true,
      all_features: false, // Or some specific ones
      support: "우선 지원",
      updates: "마이너",
      beta_access: true,
      manager: false,
      custom_dev: false,
    },
    isRecommended: false,
  },
  {
    name: "Professional",
    price: "₩89,000",
    period: "/ 영구",
    description: "모든 기능을 포함한 완벽한 솔루션입니다.",
    features: {
      license: "3 PC",
      core_features: true,
      all_features: true,
      support: "우선 지원",
      updates: "메이저 & 마이너",
      beta_access: true,
      manager: false,
      custom_dev: false,
    },
    isRecommended: true,
  },
  {
    name: "Enterprise",
    price: "별도 문의",
    period: "",
    description: "비즈니스 환경을 위한 맞춤형 플랜입니다.",
    features: {
      license: "맞춤",
      core_features: true,
      all_features: true,
      support: "전담 지원",
      updates: "메이저 & 마이너",
      beta_access: true,
      manager: true,
      custom_dev: true,
    },
    isRecommended: false,
  },
] as const

type Plan = (typeof pricingPlans)[number]

const planOrder: PlanName[] = ["Basic", "Premium", "Professional", "Enterprise"]

const PricingCard = ({
  plan,
  isCurrentPlan,
  isSelected,
  canUpgrade,
  onSelect,
  onContactClick,
  onPurchase,
}: {
  plan: Plan
  isCurrentPlan: boolean
  isSelected: boolean
  canUpgrade: boolean
  onSelect: () => void
  onContactClick: () => void
  onPurchase: (plan: Plan) => void
}) => {
  const isBasePlan = plan.name === "Basic"

  return (
    <motion.div
      whileHover={{ y: -10, transition: { duration: 0.3 } }}
      onClick={onSelect}
      className={cn(
        "relative flex h-full flex-col rounded-2xl border p-8 bg-card/50 backdrop-blur-sm cursor-pointer transition-all duration-300",
        isSelected
          ? "border-primary shadow-2xl shadow-primary/20 ring-2 ring-primary"
          : "border-border/50 hover:border-primary/50",
        plan.isRecommended && !isSelected && "border-primary/70",
      )}
    >
      {plan.isRecommended && (
        <div className="absolute -top-0 -translate-y-1/2 left-1/2 -translate-x-1/2 z-10">
          <div className="rounded-full bg-primary px-4 py-1 text-sm font-semibold text-primary-foreground">
            추천 플랜
          </div>
        </div>
      )}
      <h3 className="text-2xl font-bold">{plan.name}</h3>
      <p className="mt-2 text-muted-foreground h-10">{plan.description}</p>
      <div className="mt-6">
        <span className="text-4xl font-bold">{plan.price}</span>
        <span className="text-muted-foreground">{plan.period}</span>
      </div>
      <ul className="mt-8 space-y-4 flex-1">
        {featuresList.map((feature) => {
          const planFeature = plan.features[feature.id as keyof typeof plan.features]
          const isEnabled = !!planFeature

          return (
            <li key={feature.id} className="flex items-center gap-3">
              {isEnabled ? (
                <Check className="h-5 w-5 text-green-500 flex-shrink-0" />
              ) : (
                <X className="h-5 w-5 text-muted-foreground/50 flex-shrink-0" />
              )}
              <span className={cn(!isEnabled && "text-muted-foreground/50 line-through")}>
                {typeof planFeature === "string" ? `${feature.name}: ${planFeature}` : feature.name}
              </span>
            </li>
          )
        })}
      </ul>
      {isCurrentPlan ? (
        <Button disabled className="mt-8 w-full">
          현재 플랜
        </Button>
      ) : isBasePlan ? (
        <Button disabled className="mt-8 w-full">
          기본 플랜
        </Button>
      ) : plan.name === "Enterprise" ? (
        <Button onClick={onContactClick} className={cn("mt-8 w-full", isSelected && "bg-primary hover:bg-primary/90")}>
          문의하기
        </Button>
      ) : (
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button
              className={cn("mt-8 w-full", isSelected && "bg-primary hover:bg-primary/90")}
              disabled={!canUpgrade}
            >
              {canUpgrade ? "플랜 업그레이드" : "다운그레이드 불가"}
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>{plan.name} 플랜으로 업그레이드</AlertDialogTitle>
              <AlertDialogDescription>
                {plan.name} 플랜으로 업그레이드하시겠습니까? {plan.price}가 결제됩니다.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>취소</AlertDialogCancel>
              <AlertDialogAction onClick={() => onPurchase(plan)}>네, 업그레이드합니다</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      )}
    </motion.div>
  )
}

export default function PricingPage() {
  const { user, purchasePlan } = useAuth()
  const router = useRouter()
  const [selectedPlanName, setSelectedPlanName] = useState<PlanName>(user?.plan || "Basic")
  const [isContactModalOpen, setContactModalOpen] = useState(false)
  const [dialog, setDialog] = useState<"none" | "success" | "error">("none")

  const handlePurchase = (plan: Plan) => {
    if (!user) {
      router.push("/auth/login")
      return
    }
    if (plan.name === "Basic") {
      // This is a safeguard, the button should be disabled.
      return
    }
    if (plan.name !== "Premium" && plan.name !== "Professional" && plan.name !== "Enterprise") return

    const price = Number.parseInt(plan.price.replace(/[^0-9]/g, ""))
    if (user.balance < price) {
      setDialog("error")
      return
    }

    const success = purchasePlan(plan.name, price)
    if (success) {
      setDialog("success")
      setSelectedPlanName(plan.name)
    } else {
      setDialog("error")
    }
  }

  const currentUserPlanIndex = user ? planOrder.indexOf(user.plan) : -1

  return (
    <>
      <ContactModal isOpen={isContactModalOpen} onOpenChange={setContactModalOpen} />
      <main className="flex min-h-screen flex-col items-center pt-24 bg-background">
        <div className="container mx-auto px-4 md:px-6 py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">플랜</h1>
            <p className="mx-auto mt-4 max-w-[700px] text-muted-foreground md:text-xl">
              당신에게 가장 적합한 플랜을 선택하세요.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 items-end">
            {pricingPlans.map((plan, i) => {
              const targetPlanIndex = planOrder.indexOf(plan.name)
              const canUpgrade = user ? targetPlanIndex > currentUserPlanIndex : true

              return (
                <motion.div
                  key={plan.name}
                  initial={{ opacity: 0, y: 50, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
                  className={cn("h-full", plan.isRecommended && "mt-6 md:mt-0")}
                >
                  <PricingCard
                    plan={plan}
                    isCurrentPlan={user?.plan === plan.name}
                    isSelected={selectedPlanName === plan.name}
                    canUpgrade={canUpgrade}
                    onSelect={() => setSelectedPlanName(plan.name)}
                    onContactClick={() => setContactModalOpen(true)}
                    onPurchase={handlePurchase}
                  />
                </motion.div>
              )
            })}
          </div>
        </div>
      </main>

      <AlertDialog open={dialog === "success"} onOpenChange={() => setDialog("none")}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <div className="flex justify-center mb-4">
              <CheckCircle className="h-16 w-16 text-green-500" />
            </div>
            <AlertDialogTitle className="text-center text-2xl">업그레이드 완료!</AlertDialogTitle>
            <AlertDialogDescription className="text-center">
              플랜이 성공적으로 업그레이드되었습니다.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => setDialog("none")}>확인</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog open={dialog === "error"} onOpenChange={() => setDialog("none")}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>오류 발생</AlertDialogTitle>
            <AlertDialogDescription>
              플랜 업그레이드 중 오류가 발생했습니다. 잔액을 확인하시고 다시 시도해주세요.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setDialog("none")}>닫기</AlertDialogCancel>
            <AlertDialogAction onClick={() => router.push("/charge")}>충전하기</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
