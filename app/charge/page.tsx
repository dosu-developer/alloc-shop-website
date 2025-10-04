"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
} from "@/components/ui/alert-dialog"
import { useAuth } from "@/contexts/auth-context"
import { CheckCircle } from "lucide-react"
import { AnimatedBalance } from "@/components/animated-balance"
import { AnimatedLogo } from "@/components/animated-logo"
import { PresetChargeButton } from "@/components/preset-charge-button"

export default function ChargePage() {
  const { user, chargeBalance } = useAuth()
  const [amount, setAmount] = useState("")
  const [chargedAmount, setChargedAmount] = useState(0)
  const [bonusAmount, setBonusAmount] = useState(0)
  const [showConfirmation, setShowConfirmation] = useState(false)
  const presetAmounts = [10000, 30000, 50000, 100000, 500000, 1000000]

  const handleCharge = (chargeValue: number) => {
    if (!user || !chargeValue || chargeValue <= 0 || isNaN(chargeValue)) return

    const bonus = user.isFirstCharge ? chargeValue * 0.1 : 0
    setBonusAmount(bonus)
    setChargedAmount(chargeValue)

    chargeBalance(chargeValue)

    setShowConfirmation(true)
    setAmount("")
  }

  return (
    <>
      <main className="flex min-h-[calc(100vh-80px)] flex-col items-center justify-center p-4 bg-background">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">충전하기</h1>
          <p className="mx-auto mt-4 max-w-[700px] text-muted-foreground md:text-xl">
            Alloc Shop의 모든 서비스를 이용하기 위해 포인트를 충전하세요.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full max-w-5xl">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <Card className="bg-card/50 backdrop-blur-sm border-gradient h-full">
              <CardHeader>
                <CardTitle>충전 정보 입력</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="amount">충전 금액 (KRW)</Label>
                  <Input
                    id="amount"
                    type="number"
                    placeholder="금액을 직접 입력하세요"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="h-11"
                  />
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {presetAmounts.map((preset) => (
                    <PresetChargeButton
                      key={preset}
                      amount={preset}
                      onClick={() => setAmount(String(preset))}
                      isActive={amount === String(preset)}
                    />
                  ))}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="payment-method">결제 수단</Label>
                  <Select>
                    <SelectTrigger id="payment-method" className="h-11">
                      <SelectValue placeholder="결제 수단을 선택하세요" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="credit-card">신용카드</SelectItem>
                      <SelectItem value="bank-transfer">계좌이체</SelectItem>
                      <SelectItem value="mobile">휴대폰 결제</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button
                  size="lg"
                  className="w-full h-12"
                  onClick={() => handleCharge(Number(amount))}
                  disabled={!user || !amount}
                >
                  {user ? `${Number(amount || 0).toLocaleString()}원 충전하기` : "로그인이 필요합니다"}
                </Button>
              </CardContent>
            </Card>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="flex items-center justify-center"
          >
            <div className="relative w-[380px] h-[240px]">
              <div className="absolute inset-0 bg-primary/20 rounded-2xl blur-2xl"></div>
              <Card className="relative w-full h-full bg-gradient-to-br from-primary/30 to-background rounded-2xl shadow-2xl flex flex-col justify-between p-6 text-primary-foreground border-gradient">
                <div>
                  <div className="flex justify-between items-center">
                    <span className="text-xl font-bold">Alloc Pay</span>
                    <AnimatedLogo width={40} height={40} />
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm opacity-70">Balance</p>
                  <div className="text-4xl font-bold tracking-wider">
                    <AnimatedBalance value={user?.balance || 0} />
                  </div>
                </div>
              </Card>
            </div>
          </motion.div>
        </div>
      </main>
      <AlertDialog open={showConfirmation} onOpenChange={setShowConfirmation}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <div className="flex justify-center mb-4">
              <CheckCircle className="h-16 w-16 text-green-500" />
            </div>
            <AlertDialogTitle className="text-center text-2xl">충전 완료</AlertDialogTitle>
            <AlertDialogDescription className="text-center">
              {chargedAmount.toLocaleString()}원 충전이 성공적으로 완료되었습니다.
              {bonusAmount > 0 && (
                <p className="mt-2 text-green-500 font-semibold">
                  첫 충전 보너스로 {bonusAmount.toLocaleString()}원이 추가 지급되었습니다!
                </p>
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => setShowConfirmation(false)} className="w-full">
              확인
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
