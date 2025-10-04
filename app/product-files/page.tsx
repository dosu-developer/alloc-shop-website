"use client"
import { motion } from "framer-motion"
import { FileArchive } from "lucide-react"

export default function ProductFilesPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center pt-24 bg-background">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <FileArchive className="mx-auto h-16 w-16 text-primary" />
        <h1 className="mt-8 text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">제품 파일함</h1>
        <p className="mx-auto mt-4 max-w-[700px] text-muted-foreground md:text-xl">
          구매하신 제품의 설치 파일 및 관련 자료를 다운로드할 수 있습니다.
        </p>
      </motion.div>
    </main>
  )
}
