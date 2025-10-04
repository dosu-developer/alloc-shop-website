"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

const paymentHistory = [
  { id: "CH_101", date: "2024-07-10", amount: 50000, method: "Credit Card", status: "Success" },
  { id: "CH_102", date: "2024-06-25", amount: 30000, method: "Bank Transfer", status: "Success" },
  { id: "CH_103", date: "2024-06-15", amount: 100000, method: "Credit Card", status: "Success" },
  { id: "CH_104", date: "2024-05-30", amount: 10000, method: "Mobile", status: "Failed" },
  { id: "CH_105", date: "2024-05-12", amount: 50000, method: "Credit Card", status: "Success" },
]

export default function PaymentHistoryPage() {
  const { isLoggedIn } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoggedIn) {
      router.push("/auth/login")
    }
  }, [isLoggedIn, router])

  if (!isLoggedIn) {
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
          <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">결제 내역</h1>
          <p className="mx-auto mt-4 max-w-[700px] text-muted-foreground md:text-xl">최근 결제 내역을 확인합니다.</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card className="bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>거래 내역</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>거래 ID</TableHead>
                    <TableHead>날짜</TableHead>
                    <TableHead>결제 수단</TableHead>
                    <TableHead className="text-right">금액</TableHead>
                    <TableHead className="text-center">상태</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paymentHistory.map((payment) => (
                    <TableRow key={payment.id}>
                      <TableCell className="font-medium">{payment.id}</TableCell>
                      <TableCell>{payment.date}</TableCell>
                      <TableCell>{payment.method}</TableCell>
                      <TableCell className="text-right">₩{payment.amount.toLocaleString()}</TableCell>
                      <TableCell className="text-center">
                        <Badge
                          variant={payment.status === "Success" ? "default" : "destructive"}
                          className={payment.status === "Success" ? "bg-green-500/20 text-green-400" : ""}
                        >
                          {payment.status === "Success" ? "성공" : "실패"}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </main>
  )
}
