"use client"
import { motion } from "framer-motion"
import { Send } from "lucide-react"

export default function TelegramNoticesPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center pt-24 bg-background">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <Send className="mx-auto h-16 w-16 text-primary" />
        <h1 className="mt-8 text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">텔레그램 공지</h1>
        <p className="mx-auto mt-4 max-w-[700px] text-muted-foreground md:text-xl">
          실시간 업데이트 및 중요 공지사항을 텔레그램 채널에서 확인하세요.
        </p>
      </motion.div>
    </main>
  )
}
