import { Bot, Zap, Target, BarChart3 } from "lucide-react"

export function FeaturesSection() {
  const features = [
    {
      icon: Bot,
      title: "AI Content Generation",
      description: "Smartest model for complex marketing tasks",
      details: ["Social media posts", "Product descriptions", "Email campaigns"],
    },
    {
      icon: Zap,
      title: "Video Creation",
      description: "Affordable model balancing speed and intelligence",
      details: ["Promo videos", "Product showcases", "Brand stories"],
    },
    {
      icon: Target,
      title: "Virtual Models",
      description: "Fastest, most cost-effective model for low-latency tasks",
      details: ["Fashion modeling", "Product photography", "Brand representation"],
    },
    {
      icon: BarChart3,
      title: "Analytics Dashboard",
      description: "Track performance and optimize campaigns",
      details: ["Engagement metrics", "ROI tracking", "Performance insights"],
    },
  ]

  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Flagship Models</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">Our AI models</p>
          <p className="text-gray-500 mt-4 max-w-3xl mx-auto">
            Powerful general purpose models for a variety of real-world marketing tasks with a refreshed knowledge
            cutoff of June 2024.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div key={feature.title} className="bg-gray-900/50 border border-gray-800 rounded-lg p-6 hover-lift">
              <div className="flex items-center mb-4">
                <feature.icon className="h-6 w-6 text-white mr-3" />
                <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
              </div>
              <p className="text-gray-400 mb-4">{feature.description}</p>
              <div className="space-y-2">
                {feature.details.map((detail, i) => (
                  <div key={i} className="flex items-center text-sm text-gray-500">
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-3"></div>
                    {detail}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
