"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Copy, Package, BookOpen, CreditCard } from "lucide-react"
import { toast } from "sonner"

const typeIcons = {
  product: Package,
  lecture: BookOpen,
  plan: CreditCard,
}

export default function PurchaseHistoryPage() {
  const { user, isLoggedIn } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoggedIn) {
      router.push("/auth/login")
    }
  }, [isLoggedIn, router])

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code)
    toast.success("복사 완료", {
      description: "라이센스 코드가 클립보드에 복사되었습니다.",
    })
  }

  if (!isLoggedIn || !user) {
    return null
  }

  return (
    <main className="flex min-h-screen flex-col items-center pt-24 bg-background">
      <div className="container mx-auto px-4 md:px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">구매 내역</h1>
          <p className="mx-auto mt-4 max-w-[700px] text-muted-foreground md:text-xl">
            최근 제품 및 강의 구매 내역입니다.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card className="bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>구매 목록</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>주문 ID</TableHead>
                    <TableHead>날짜</TableHead>
                    <TableHead>항목</TableHead>
                    <TableHead>라이센스/상세</TableHead>
                    <TableHead className="text-right">가격</TableHead>
                    <TableHead className="text-center">상태</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {user.purchases.map((purchase) => {
                    const Icon = typeIcons[purchase.type]
                    return (
                      <TableRow key={purchase.id}>
                        <TableCell className="font-medium">{purchase.id}</TableCell>
                        <TableCell>{purchase.date}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Icon className="h-4 w-4 text-muted-foreground" />
                            <span className="font-medium">{purchase.item}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          {purchase.licenseCode ? (
                            <div className="flex items-center gap-2 font-mono text-sm">
                              <span>{purchase.licenseCode}</span>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-7 w-7"
                                onClick={() => handleCopy(purchase.licenseCode!)}
                              >
                                <Copy className="h-3.5 w-3.5" />
                              </Button>
                            </div>
                          ) : purchase.details ? (
                            <span className="text-sm text-muted-foreground">{purchase.details}</span>
                          ) : (
                            "-"
                          )}
                        </TableCell>
                        <TableCell className="text-right">₩{purchase.price.toLocaleString()}</TableCell>
                        <TableCell className="text-center">
                          <Badge
                            variant={purchase.status === "Completed" ? "default" : "outline"}
                            className={
                              purchase.status === "Completed"
                                ? "bg-green-500/20 text-green-400"
                                : "bg-yellow-500/20 text-yellow-400"
                            }
                          >
                            {purchase.status === "Completed" ? "완료" : "환불"}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </main>
  )
}
