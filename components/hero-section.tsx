"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Play } from "lucide-react"

export function HeroSection() {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-4xl mx-auto text-center fade-in">
        <h1 className="text-5xl md:text-7xl font-bold mb-8 text-white text-balance leading-tight">
          The fastest and most powerful
          <br />
          <span className="text-gray-400">platform for building AI marketing</span>
        </h1>

        <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto text-pretty">
          Build transformative marketing experiences powered by industry-leading AI models and tools.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <Button className="btn-primary text-lg px-8 py-3 hover-lift">
            Start building
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <Button className="btn-secondary text-lg px-8 py-3 hover-lift">
            <Play className="mr-2 h-4 w-4" />
            Watch Demo
          </Button>
        </div>
      </div>
    </section>
  )
}
