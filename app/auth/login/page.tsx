"use client"

import type React from "react"

import { cn } from "@/lib/utils"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { motion } from "framer-motion"
import { Github } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"
import { AnimatedLogo } from "@/components/animated-logo"

export default function LoginPage() {
  const { login } = useAuth()
  const router = useRouter()

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    login()
    router.push("/")
  }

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
            <h1 className="text-3xl font-bold">로그인</h1>
            <p className="text-balance text-muted-foreground">아이디와 비밀번호를 입력해주세요</p>
          </div>
          <form onSubmit={handleLogin} className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="id">아이디</Label>
              <Input id="id" type="text" placeholder="아이디를 입력하세요" required />
            </div>
            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="password">비밀번호</Label>
                <Link href="#" className="ml-auto inline-block text-sm underline">
                  비밀번호를 잊으셨나요?
                </Link>
              </div>
              <Input id="password" type="password" required />
            </div>
            <Button type="submit" className="w-full">
              로그인
            </Button>
            <Button variant="outline" className="w-full bg-transparent">
              <Github className="mr-2 h-4 w-4" />
              GitHub으로 로그인
            </Button>
          </form>
          <div className="mt-4 text-center text-sm">
            계정이 없으신가요?{" "}
            <Link href="/auth/register" className="underline">
              회원가입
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
