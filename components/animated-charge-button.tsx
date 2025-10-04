"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function AnimatedChargeButton() {
  const buttonVariants = {
    rest: {
      rotate: 0,
    },
    hover: {
      rotate: [0, -1, 1, -1, 1, -1, 1, 0],
      transition: {
        duration: 0.5,
        ease: "easeInOut",
        repeat: 3,
      },
    },
  }

  const progressVariants = {
    rest: {
      width: "0%",
    },
    hover: {
      width: "100%",
      transition: {
        duration: 2,
        ease: "linear",
      },
    },
  }

  return (
    <Link href="/charge" passHref>
      <motion.div initial="rest" whileHover="hover" animate="rest" className="mt-8">
        <motion.div variants={buttonVariants}>
          <Button size="lg" className="group relative overflow-hidden w-[180px]">
            <motion.div className="absolute inset-0 bg-primary/50" variants={progressVariants} />
            <span className="relative z-10">지금 충전하기</span>
            <ArrowRight className="relative z-10 ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Button>
        </motion.div>
      </motion.div>
    </Link>
  )
}
