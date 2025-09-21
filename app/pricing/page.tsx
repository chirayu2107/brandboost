import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { PricingSection } from "@/components/pricing-section"

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navigation />

      <main className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
              Simple, Transparent
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-400"> Pricing</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto text-pretty mb-8">
              Choose the perfect plan for your business. Start free and scale as you grow.
            </p>

            <div className="flex items-center justify-center gap-4 mb-8">
              <span className="text-gray-400">Monthly</span>
              <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 focus:ring-offset-black">
                <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-1" />
              </button>
              <span className="text-white">Yearly</span>
              <span className="text-xs bg-teal-500/20 text-teal-400 px-2 py-1 rounded-full">Save 20%</span>
            </div>
          </div>

          <PricingSection />

          <div className="mt-20">
            <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
            <div className="max-w-4xl mx-auto space-y-6">
              {[
                {
                  question: "Can I change my plan anytime?",
                  answer: "Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.",
                },
                {
                  question: "What happens if I exceed my plan limits?",
                  answer:
                    "We'll notify you when you're approaching your limits. You can upgrade or purchase additional credits.",
                },
                {
                  question: "Do you offer refunds?",
                  answer: "Yes, we offer a 30-day money-back guarantee for all paid plans.",
                },
                {
                  question: "Is there a free trial?",
                  answer: "Yes, all plans come with a 14-day free trial. No credit card required.",
                },
              ].map((faq, index) => (
                <div key={index} className="bg-gray-900/50 border border-gray-800 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-white mb-2">{faq.question}</h3>
                  <p className="text-gray-400">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
