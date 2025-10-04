"use client"

import { cn } from "@/lib/utils"

interface AnimatedLogoProps {
  width?: number
  height?: number
  className?: string
}

export function AnimatedLogo({ width = 400, height = 400, className }: AnimatedLogoProps) {
  return (
    <div
      className={cn("relative flex items-center justify-center", className)}
      style={{ width: `${width}px`, height: `${height}px` }}
    >
      {/* Multi-color Aura/Glow Effect */}
      <div
        className="absolute inset-0 rounded-full bg-[radial-gradient(ellipse_at_center,theme(colors.aura-purple/0.4),transparent_65%)] opacity-75 blur-3xl animate-pulse"
        style={{
          width: `${width * 1.5}px`,
          height: `${height * 1.5}px`,
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
      />
      <div
        className="absolute inset-0 rounded-full bg-[radial-gradient(ellipse_at_center,theme(colors.aura-cyan/0.3),transparent_70%)] opacity-75 blur-3xl animate-pulse [animation-delay:-2s]"
        style={{
          width: `${width * 1.25}px`,
          height: `${height * 1.25}px`,
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
      />
      <video width={width} height={height} autoPlay loop muted playsInline className="rounded-full relative z-10">
        <source src="/alloc-logo-animated.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  )
}

