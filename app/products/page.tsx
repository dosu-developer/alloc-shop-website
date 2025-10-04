"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import {
  Cpu,
  ShieldCheck,
  Gamepad2,
  CheckCircle,
  Target,
  LayoutGrid,
  List,
  XCircle,
  DollarSign,
  Key,
  Copy,
  Archive,
  Clock,
} from "lucide-react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
} from "@/components/ui/alert-dialog"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"
import { toast } from "sonner"

const productCategories = [
  {
    slug: "pc-optimization",
    icon: Cpu,
    title: "PC 최적화",
    products: [
      {
        name: "Alloc Optimizer Pro",
        stock: 82,
        pricing: [{ duration: "영구", price: 49000 }],
        imageQuery: "futuristic UI for a PC optimization software with glowing blue and purple circuits",
        features: ["원클릭 자동 최적화", "실시간 시스템 모니터링", "게임 부스트 모드", "레지스트리 정리"],
        details:
          "Alloc Optimizer Pro는 복잡한 설정 없이 단 한 번의 클릭으로 PC의 성능을 최대치로 끌어올립니다. 실시간으로 시스템 리소스를 감시하고 불필요한 프로세스를 정리하여 항상 최상의 상태를 유지합니다.",
      },
    ],
  },
  {
    slug: "security",
    icon: ShieldCheck,
    title: "보안 솔루션",
    products: [
      {
        name: "Secure Guard VPN",
        stock: 45,
        pricing: [
          { duration: "30일", price: 9900 },
          { duration: "1년", price: 89000 },
        ],
        imageQuery: "glowing digital shield protecting a data stream in cyberspace",
        features: ["AES-256 암호화", "No-Log 정책", "전 세계 50개국 서버", "멀티 디바이스 지원"],
        details:
          "미국방성에서 사용하는 것과 동일한 등급의 AES-256 암호화 기술로 당신의 인터넷 활동을 완벽하게 보호합니다. 어떠한 로그도 남기지 않는 강력한 No-Log 정책으로 프라이버시를 보장합니다.",
      },
    ],
  },
  {
    slug: "game-macro",
    icon: Gamepad2,
    title: "게임별 매크로",
    games: [
      { name: "리그 오브 레전드", slug: "lol" },
      { name: "메이플스토리", slug: "maplestory" },
      { name: "로스트아크", slug: "lostark" },
    ],
    products: [
      {
        game: "lol",
        type: "Macro",
        name: "LoL-Mastery Suite",
        stock: 37,
        pricing: [
          { duration: "7일", price: 15000 },
          { duration: "30일", price: 45000 },
        ],
        imageQuery: "holographic interface for a League of Legends macro with champion icons",
        features: ["자동 스킬 콤보", "정글링 최적화", "CS 자동 수급", "사용자 지정 스크립트"],
        details: "정교한 콤보와 최적의 동선으로 협곡을 지배하세요. Mastery Suite가 당신을 챌린저로 이끌어줍니다.",
      },
      {
        game: "maplestory",
        type: "Macro",
        name: "MapleStory Auto-Hunter",
        stock: 21,
        pricing: [
          { duration: "7일", price: 20000 },
          { duration: "30일", price: 60000 },
        ],
        imageQuery: "pixel art style interface for a Maplestory macro with cute monsters",
        features: ["자동 사냥 및 줍기", "룬/엘리트 보스 자동 해제", "HP/MP 자동 회복", "다중 클라이언트 지원"],
        details: "지루한 반복 사냥은 이제 그만. Auto-Hunter가 24시간 당신의 캐릭터를 성장시킵니다.",
      },
      {
        game: "lostark",
        type: "Macro",
        name: "LostArk Chaos-Runner",
        stock: 55,
        pricing: [
          { duration: "7일", price: 12000 },
          { duration: "30일", price: 30000 },
        ],
        imageQuery: "dark fantasy UI for a Lost Ark macro with glowing runes",
        features: ["카오스 던전 자동 클리어", "가디언 토벌 지원", "생활 스킬 자동화", "일일/주간 숙제 관리"],
        details: "매일 반복되는 숙제를 Chaos-Runner에게 맡기고, 레이드의 즐거움에만 집중하세요.",
      },
      {
        game: "maplestory",
        type: "Hack",
        name: "MapleStory Godmode",
        stock: 5,
        pricing: [{ duration: "30일", price: 150000 }],
        imageQuery: "glitching pixel art character in Maplestory with god-like powers",
        features: ["무적 모드", "공격 속도 최대", "무한 점프", "몬스터 자동 흡수"],
        details: "메이플 월드의 신이 되어보세요. 모든 제약을 뛰어넘는 궁극의 플레이를 경험할 수 있습니다.",
      },
    ],
  },
  {
    slug: "marketing",
    icon: Target,
    title: "마케팅 프로그램",
    products: [
      {
        name: "Golden Keyword Finder",
        stock: 99,
        pricing: [{ duration: "영구", price: 129000 }],
        imageQuery: "AI brain analyzing data streams to find a glowing golden keyword",
        features: ["LLM 기반 키워드 분석", "최신 트렌드 키워드 식별", "경쟁 강도 분석", "콘텐츠 아이디어 제안"],
        details:
          "대규모 언어 모델(LLM)과 데이터 파이프라인을 이용해 최신 및 추천 키워드를 식별하고, 그중 가장 가치 있는 '황금 키워드'를 추출해내는 강력한 SEO 분석 도구입니다.",
      },
    ],
  },
]

type Product = (typeof productCategories)[0]["products"][0] & { game?: string; type?: string }
type PricingOption = Product["pricing"][0]
type LayoutType = "grid" | "list"
type DialogType = "none" | "purchase" | "error" | "success"

const ProductCard = ({
  product,
  onPurchaseClick,
  isSelected,
}: {
  product: Product
  onPurchaseClick: (p: Product) => void
  isSelected: boolean
}) => (
  <motion.div
    layout
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{
      opacity: 1,
      scale: isSelected ? 1.05 : 1,
      boxShadow: isSelected ? "0 0 30px hsl(var(--primary) / 0.5)" : "0 0 0px hsl(var(--primary) / 0)",
    }}
    exit={{ opacity: 0, scale: 0.8 }}
    transition={{ duration: 0.4, ease: "easeOut" }}
    className="group rounded-lg"
  >
    <Card className="h-full bg-card/50 backdrop-blur-sm border-border/50 transition-all duration-300 hover:border-primary group-hover:shadow-2xl group-hover:shadow-primary/20 flex flex-col hover:-translate-y-2">
      <CardHeader className="p-0">
        <div className="relative aspect-video overflow-hidden rounded-t-lg">
          <Image
            src={`/abstract-geometric-shapes.png?width=400&height=225&query=${encodeURIComponent(product.imageQuery)}`}
            alt={product.name}
            layout="fill"
            objectFit="cover"
            className="transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      </CardHeader>
      <CardContent className="p-4 flex-1 flex flex-col">
        <CardTitle className="text-lg">{product.name}</CardTitle>
        <p className="text-sm text-muted-foreground mt-1">{product.details.substring(0, 50)}...</p>
        <div className="mt-3 flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Archive className="h-4 w-4" />
            <span>재고: {product.stock}개</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="h-4 w-4" />
            <span>{product.pricing.map((p) => p.duration).join(" / ")}</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button className="w-full" size="sm" onClick={() => onPurchaseClick(product)}>
          구매하기
        </Button>
      </CardFooter>
    </Card>
  </motion.div>
)

const PurchaseDialog = ({
  dialog,
  closeDialog,
  handleConfirmPurchase,
}: {
  dialog: { type: DialogType; data: Product | null; license?: string }
  closeDialog: () => void
  handleConfirmPurchase: (product: Product, price: PricingOption) => void
}) => {
  const product = dialog.data
  const [selectedPrice, setSelectedPrice] = useState<PricingOption | null>(null)

  useEffect(() => {
    if (product) {
      // Reset state when the product changes
      setSelectedPrice(product.pricing.length === 1 ? product.pricing[0] : null)
    }
  }, [product])

  if (dialog.type !== "purchase" || !product) return null

  return (
    <Dialog open={dialog.type === "purchase"} onOpenChange={closeDialog}>
      <DialogContent className="sm:max-w-[800px] bg-card/80 backdrop-blur-xl grid grid-cols-1 md:grid-cols-2 gap-6 p-0">
        <div className="relative h-64 md:h-full">
          <Image
            src={`/abstract-geometric-shapes.png?width=400&height=400&query=${encodeURIComponent(product.imageQuery)}`}
            alt={product.name}
            layout="fill"
            objectFit="cover"
            className="rounded-l-lg"
          />
        </div>
        <div className="p-6 flex flex-col">
          <DialogHeader>
            <DialogTitle className="text-2xl">{product.name}</DialogTitle>
            <DialogDescription>{product.details}</DialogDescription>
          </DialogHeader>
          <div className="my-4 flex-1">
            <h4 className="font-semibold mb-2">주요 기능</h4>
            <ul className="space-y-1.5 text-sm text-muted-foreground">
              {product.features.map((feature, i) => (
                <li key={i} className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-4">
            <div>
              <Label className="font-semibold">사용 기간 선택</Label>
              <RadioGroup
                value={selectedPrice?.duration}
                onValueChange={(value) => setSelectedPrice(product.pricing.find((p) => p.duration === value) || null)}
                className="mt-2 grid grid-cols-2 gap-2"
              >
                {product.pricing.map((p) => (
                  <Label
                    key={p.duration}
                    htmlFor={p.duration}
                    className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-3 hover:bg-accent hover:text-accent-foreground [&:has([data-state=checked])]:border-primary"
                  >
                    <RadioGroupItem value={p.duration} id={p.duration} className="sr-only" />
                    <span className="font-semibold">{p.duration}</span>
                    <span className="text-xs text-muted-foreground">₩{p.price.toLocaleString()}</span>
                  </Label>
                ))}
              </RadioGroup>
            </div>
            <div className="flex items-center justify-between text-sm p-3 bg-secondary rounded-md">
              <span className="text-muted-foreground">남은 재고</span>
              <span className="font-bold">{product.stock}개</span>
            </div>
          </div>
          <DialogFooter className="mt-6">
            <Button
              type="button"
              size="lg"
              className="w-full"
              onClick={() => selectedPrice && handleConfirmPurchase(product, selectedPrice)}
              disabled={!selectedPrice || product.stock === 0}
            >
              {product.stock > 0 ? `₩${(selectedPrice?.price || 0).toLocaleString()}에 구매하기` : "재고 없음"}
            </Button>
          </DialogFooter>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default function ProductsPage() {
  const { user, purchaseProductWithLicense } = useAuth()
  const router = useRouter()

  const [layout, setLayout] = useState<LayoutType>("grid")
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [selectedGame, setSelectedGame] = useState<string>("all")
  const [selectedCard, setSelectedCard] = useState<string | null>(null)
  const [dialog, setDialog] = useState<{ type: DialogType; data: Product | null; license?: string }>({
    type: "none",
    data: null,
  })

  const openDialog = (type: DialogType, data: Product | null = null, license?: string) => {
    setDialog({ type, data, license })
  }
  const closeDialog = () => {
    setDialog({ type: "none", data: null })
    setSelectedCard(null)
  }

  const handlePurchaseClick = (product: Product) => {
    setSelectedCard(product.name)
    if (!user) {
      router.push("/auth/login")
      return
    }
    openDialog("purchase", product)
  }

  const handleConfirmPurchase = (product: Product, priceOption: PricingOption) => {
    if (!user) {
      router.push("/auth/login")
      return
    }
    if (user.balance < priceOption.price) {
      openDialog("error", product)
      return
    }

    const licenseCode = purchaseProductWithLicense(product.name, priceOption.price)
    if (licenseCode) {
      // In a real app, you'd also update the product stock on the server.
      openDialog("success", product, licenseCode)
    } else {
      openDialog("error", product)
    }
  }

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code)
    toast.success("복사 완료", {
      description: "라이센스 코드가 클립보드에 복사되었습니다.",
    })
  }

  const allProducts = productCategories.flatMap((cat) => cat.products.map((p) => ({ ...p, categorySlug: cat.slug })))

  const filteredProducts = allProducts.filter((product) => {
    if (selectedCategory !== "all" && product.categorySlug !== selectedCategory) {
      return false
    }
    if (
      selectedCategory === "game-macro" &&
      selectedGame !== "all" &&
      (!("game" in product) || product.game !== selectedGame)
    ) {
      return false
    }
    return true
  })

  const gameMacroCategory = productCategories.find((c) => c.slug === "game-macro")

  return (
    <>
      <main className="flex min-h-screen flex-col items-center pt-24 bg-background">
        <div className="container mx-auto px-4 md:px-6 py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-8"
          >
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">제품 및 솔루션</h1>
            <p className="mx-auto mt-4 max-w-[700px] text-muted-foreground md:text-xl">
              혁신적인 기술로 제작된 Alloc Shop의 솔루션들을 만나보세요.
            </p>
          </motion.div>

          <div className="sticky top-20 z-30 bg-background/80 backdrop-blur-lg py-4 mb-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex flex-wrap gap-2">
              <Button
                variant={selectedCategory === "all" ? "default" : "outline"}
                onClick={() => {
                  setSelectedCategory("all")
                  setSelectedGame("all")
                }}
              >
                전체보기
              </Button>
              {productCategories.map((cat) => (
                <Button
                  key={cat.slug}
                  variant={selectedCategory === cat.slug ? "default" : "outline"}
                  onClick={() => setSelectedCategory(cat.slug)}
                >
                  <cat.icon className="mr-2 h-4 w-4" />
                  {cat.title}
                </Button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <Button variant={layout === "grid" ? "secondary" : "ghost"} size="icon" onClick={() => setLayout("grid")}>
                <LayoutGrid className="h-4 w-4" />
              </Button>
              <Button variant={layout === "list" ? "secondary" : "ghost"} size="icon" onClick={() => setLayout("list")}>
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <AnimatePresence>
            {selectedCategory === "game-macro" && gameMacroCategory?.games && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="mb-8 flex flex-wrap gap-2"
              >
                <Button
                  variant={selectedGame === "all" ? "secondary" : "outline"}
                  onClick={() => setSelectedGame("all")}
                  size="sm"
                >
                  전체 게임
                </Button>
                {gameMacroCategory.games.map((game) => (
                  <Button
                    key={game.slug}
                    variant={selectedGame === game.slug ? "secondary" : "outline"}
                    onClick={() => setSelectedGame(game.slug)}
                    size="sm"
                  >
                    {game.name}
                  </Button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          <motion.div
            layout
            className={cn(
              "gap-6",
              layout === "list" ? "flex flex-col" : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
            )}
          >
            <AnimatePresence>
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.name}
                  product={product}
                  onPurchaseClick={handlePurchaseClick}
                  isSelected={selectedCard === product.name}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </main>

      {/* Dialogs */}
      <PurchaseDialog dialog={dialog} closeDialog={closeDialog} handleConfirmPurchase={handleConfirmPurchase} />

      <AlertDialog open={dialog.type === "error"} onOpenChange={closeDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <div className="flex justify-center mb-4">
              <XCircle className="h-16 w-16 text-destructive" />
            </div>
            <AlertDialogTitle className="text-center text-2xl">잔액 부족</AlertDialogTitle>
            <AlertDialogDescription className="text-center">
              제품을 구매하기 위한 잔액이 부족합니다.
              <br />
              충전 페이지로 이동하여 포인트를 충전해주세요.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="sm:justify-center">
            <Button variant="secondary" onClick={closeDialog}>
              닫기
            </Button>
            <Button onClick={() => router.push("/charge")}>
              <DollarSign className="mr-2 h-4 w-4" />
              충전하기
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog open={dialog.type === "success"} onOpenChange={closeDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="flex justify-center mb-4"
            >
              <CheckCircle className="h-16 w-16 text-green-500" />
            </motion.div>
            <AlertDialogTitle className="text-center text-2xl">구매 완료!</AlertDialogTitle>
            <AlertDialogDescription className="text-center">
              <strong>{dialog.data?.name}</strong> 구매가 완료되었습니다.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="my-4 p-4 bg-secondary rounded-lg border border-dashed border-primary"
          >
            <div className="flex items-center gap-3 mb-2">
              <Key className="h-5 w-5 text-primary" />
              <h3 className="font-semibold">발급된 라이센스 코드</h3>
            </div>
            <div className="flex items-center justify-between gap-2 bg-background p-3 rounded-md">
              <code className="font-mono text-sm text-foreground">{dialog.license}</code>
              <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => handleCopy(dialog.license || "")}>
                <Copy className="h-3.5 w-3.5" />
              </Button>
            </div>
          </motion.div>
          <div className="mt-4 flex w-full flex-col gap-2">
            <Button onClick={() => router.push("/purchase-history")} className="w-full">
              구매 내역 확인
            </Button>
            <Button onClick={closeDialog} variant="outline" className="w-full bg-transparent">
              닫기
            </Button>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
