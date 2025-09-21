import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Zap,
  Target,
  BarChart3,
  Users,
  MessageSquare,
  Calendar,
  Sparkles,
  TrendingUp,
  Shield,
  Clock,
  Globe,
  Smartphone,
} from "lucide-react"

export default function FeaturesPage() {
  const features = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: "AI-Powered Content Generation",
      description: "Generate high-converting marketing content in seconds using advanced AI algorithms.",
      category: "Content Creation",
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "Smart Audience Targeting",
      description: "Identify and target your ideal customers with precision using AI-driven insights.",
      category: "Targeting",
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Real-time Analytics",
      description: "Track campaign performance with detailed analytics and actionable insights.",
      category: "Analytics",
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Customer Segmentation",
      description: "Automatically segment your audience for personalized marketing campaigns.",
      category: "Segmentation",
    },
    {
      icon: <MessageSquare className="w-6 h-6" />,
      title: "Multi-Channel Campaigns",
      description: "Run coordinated campaigns across email, social media, and web platforms.",
      category: "Campaigns",
    },
    {
      icon: <Calendar className="w-6 h-6" />,
      title: "Automated Scheduling",
      description: "Schedule and automate your marketing campaigns for optimal timing.",
      category: "Automation",
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "Brand Voice Optimization",
      description: "Maintain consistent brand voice across all marketing materials.",
      category: "Branding",
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Performance Optimization",
      description: "Continuously optimize campaigns based on performance data.",
      category: "Optimization",
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Enterprise Security",
      description: "Bank-level security with SOC 2 compliance and data encryption.",
      category: "Security",
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "24/7 Support",
      description: "Round-the-clock customer support and dedicated account management.",
      category: "Support",
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: "Global Reach",
      description: "Support for multiple languages and international markets.",
      category: "Global",
    },
    {
      icon: <Smartphone className="w-6 h-6" />,
      title: "Mobile Optimization",
      description: "Fully responsive design optimized for mobile and tablet devices.",
      category: "Mobile",
    },
  ]

  return (
    <div className="min-h-screen bg-black text-white">
      <Navigation />

      <main className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
              Powerful Features for
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-400">
                {" "}
                Modern Marketing
              </span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto text-pretty">
              Discover the comprehensive suite of AI-powered tools designed to transform your marketing strategy and
              drive exceptional results.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="bg-gray-900/50 border-gray-800 hover:border-gray-700 transition-all duration-300 hover:scale-105"
              >
                <CardHeader>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2 bg-teal-500/10 rounded-lg text-teal-400">{feature.icon}</div>
                    <Badge variant="secondary" className="bg-gray-800 text-gray-300">
                      {feature.category}
                    </Badge>
                  </div>
                  <CardTitle className="text-white text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-400 text-base">{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* CTA Section */}
          <div className="mt-20 text-center">
            <div className="bg-gradient-to-r from-teal-500/10 to-blue-500/10 rounded-2xl p-8 border border-gray-800">
              <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
              <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
                Join thousands of businesses already using BRANDBOOST AI to transform their marketing efforts.
              </p>
              <Button className="btn-primary text-lg px-8 py-3">Start Free Trial</Button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
