"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { AnimatedLogo } from "@/components/animated-logo"

export default function RegisterPage() {
  return (
    <div className="w-full lg:grid lg:min-h-screen lg:grid-cols-2 xl:min-h-screen">
      <div className="flex items-center justify-center py-12">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mx-auto grid w-[350px] gap-6"
        >
          <div className="grid gap-2 text-center">
            <h1 className="text-3xl font-bold">회원가입</h1>
            <p className="text-balance text-muted-foreground">정보를 입력하여 계정을 생성하세요</p>
          </div>
          <div className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="email">이메일</Label>
              <Input id="email" type="email" placeholder="m@example.com" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="id">아이디</Label>
              <Input id="id" type="text" placeholder="사용할 아이디를 입력하세요" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">비밀번호</Label>
              <Input id="password" type="password" required />
            </div>
            <Button type="submit" className="w-full">
              계정 생성하기
            </Button>
          </div>
          <div className="mt-4 text-center text-sm">
            이미 계정이 있으신가요?{" "}
            <Link href="/auth/login" className="underline">
              로그인
            </Link>
          </div>
        </motion.div>
      </div>
      <div className="hidden bg-muted lg:block relative overflow-hidden">
        <div
          className={cn(
            "absolute inset-0",
            "bg-background",
            "bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]",
          )}
        ></div>
        <div className="h-full w-full flex items-center justify-center">
          <AnimatedLogo width={400} height={400} />
        </div>
      </div>
    </div>
  )
}
