"use client"

import { useEffect, useRef } from "react"
import { animate } from "framer-motion"

type AnimatedBalanceProps = {
  value: number
}

export function AnimatedBalance({ value }: AnimatedBalanceProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const previousValue = useRef(value)

  useEffect(() => {
    const controls = animate(previousValue.current, value, {
      duration: 1.5,
      ease: "easeOut",
      onUpdate(latest) {
        if (ref.current) {
          ref.current.textContent = `₩ ${Math.round(latest).toLocaleString()}`
        }
      },
    })
    previousValue.current = value
    return () => controls.stop()
  }, [value])

  return <span ref={ref} />
}
