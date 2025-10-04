"use client"
import { motion } from "framer-motion"
import { Headset } from "lucide-react"

export default function TelegramSupportPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center pt-24 bg-background">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <Headset className="mx-auto h-16 w-16 text-primary" />
        <h1 className="mt-8 text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">텔레그램 문의</h1>
        <p className="mx-auto mt-4 max-w-[700px] text-muted-foreground md:text-xl">
          전문가와 1:1로 상담하고 문제를 신속하게 해결하세요.
        </p>
      </motion.div>
    </main>
  )
}
