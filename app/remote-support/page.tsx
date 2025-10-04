"use client"
import { motion } from "framer-motion"
import { Headset } from "lucide-react"

export default function RemoteSupportPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center pt-24 bg-background">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <Headset className="mx-auto h-16 w-16 text-primary" />
        <h1 className="mt-8 text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">원격 지원</h1>
        <p className="mx-auto mt-4 max-w-[700px] text-muted-foreground md:text-xl">
          전문가가 직접 원격으로 접속하여 문제를 해결해 드립니다.
        </p>
      </motion.div>
    </main>
  )
}
