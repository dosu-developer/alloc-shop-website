"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface PresetChargeButtonProps {
  amount: number
  onClick: () => void
  isActive: boolean
}

export function PresetChargeButton({ amount, onClick, isActive }: PresetChargeButtonProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      <Button
        variant="outline"
        className={cn(
          "w-full bg-secondary/50 transition-colors duration-200 ease-in-out",
          "hover:bg-primary/20 hover:border-primary",
          isActive && "border-2 border-primary bg-primary/10 text-primary ring-2 ring-primary/50",
        )}
        onClick={onClick}
      >
        {amount.toLocaleString()}원
      </Button>
    </motion.div>
  )
}
