"use client"

import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"
import { useState } from "react"

const plans = [
  {
    name: "Starter",
    monthlyPrice: 19,
    description: "Perfect for small cafés and boutiques getting started",
    features: [
      "50 AI-generated posts per month",
      "5 video ads per month",
      "Basic branding kit",
      "Social media scheduling",
      "Email support",
      "Mobile app access",
    ],
  },
  {
    name: "Growth",
    monthlyPrice: 79,
    description: "Most popular for growing businesses",
    features: [
      "200 AI-generated posts per month",
      "20 video ads per month",
      "10 virtual model images",
      "Complete branding kit",
      "Advanced analytics",
      "Priority support",
      "Custom templates",
      "A/B testing tools",
    ],
    popular: true,
  },
  {
    name: "Premium",
    monthlyPrice: 159,
    description: "For established brands scaling fast",
    features: [
      "Unlimited AI-generated content",
      "Unlimited video ads",
      "Unlimited virtual models",
      "White-label branding",
      "API access",
      "Dedicated account manager",
      "Custom AI training",
      "Advanced integrations",
    ],
  },
]

export function PricingSection() {
  const [isYearly, setIsYearly] = useState(false)

  const getPrice = (monthlyPrice: number) => {
    if (isYearly) {
      return Math.round(monthlyPrice * 0.8) // 20% discount
    }
    return monthlyPrice
  }

  return (
    <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 border-b border-white/10">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-center gap-4 mb-12">
          <span className={`text-sm ${!isYearly ? "text-white" : "text-gray-400"}`}>Monthly</span>
          <button
            onClick={() => setIsYearly(!isYearly)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 focus:ring-offset-black ${
              isYearly ? "bg-teal-500" : "bg-gray-700"
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                isYearly ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
          <span className={`text-sm ${isYearly ? "text-white" : "text-gray-400"}`}>Yearly</span>
          {isYearly && <span className="text-xs bg-teal-500/20 text-teal-400 px-2 py-1 rounded-full">Save 20%</span>}
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={plan.name}
              className={`bg-gray-900/50 border rounded-lg p-8 hover-lift ${
                plan.popular ? "border-white ring-1 ring-white" : "border-gray-800"
              }`}
            >
              {plan.popular && (
                <div className="text-center mb-4">
                  <span className="bg-white text-black text-sm font-medium px-3 py-1 rounded-full">Most Popular</span>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-white">${getPrice(plan.monthlyPrice)}</span>
                  <span className="text-gray-400">/{isYearly ? "year" : "month"}</span>
                  {isYearly && <div className="text-sm text-gray-500 line-through">${plan.monthlyPrice * 12}/year</div>}
                </div>
                <p className="text-xl text-gray-400 max-w-2xl mx-auto">{plan.description}</p>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center text-sm text-gray-300">
                    <Check className="h-4 w-4 text-green-500 mr-3 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Button className={`w-full ${plan.popular ? "btn-primary" : "btn-secondary"}`}>Get Started</Button>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-gray-900/50 to-gray-800/50 border border-gray-700 rounded-2xl p-8 lg:p-12">
            <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4">Need Something Custom?</h3>
            <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
              For enterprise clients with specific requirements, we offer custom solutions with dedicated support and
              tailored features.
            </p>
            <Button variant="outline" className="border-gray-600 text-white hover:bg-gray-800 bg-transparent">
              Contact Sales
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
