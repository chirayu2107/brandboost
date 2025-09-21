"use client"

import { Zap, Sparkles, Bot } from "lucide-react"

export function BrandBoostLogo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const sizeClasses = {
    sm: "h-8 w-8",
    md: "h-12 w-12",
    lg: "h-16 w-16",
  }

  const textSizeClasses = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-4xl",
  }

  return (
    <div className="flex items-center space-x-3">
      <div className="relative">
        <div className="absolute inset-0 animate-pulse-slow bg-primary/20 rounded-full blur-xl"></div>
        <div className="relative bg-gradient-to-br from-primary via-secondary to-accent p-3 rounded-xl border border-primary/30 animate-float">
          <div className="relative">
            <Bot className={`${sizeClasses[size]} text-white animate-bounce-slow`} />
            <Sparkles className="absolute -top-1 -right-1 h-4 w-4 text-accent animate-spin-slow" />
            <Zap className="absolute -bottom-1 -left-1 h-3 w-3 text-secondary animate-pulse" />
          </div>
        </div>
      </div>
      <div className="flex flex-col">
        <h1 className={`${textSizeClasses[size]} font-bold gradient-text leading-none`}>BRANDBOOST</h1>
        <span className="text-xs text-primary font-semibold tracking-wider animate-pulse">AI POWERED</span>
      </div>
    </div>
  )
}
