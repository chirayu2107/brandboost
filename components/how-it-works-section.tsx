import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Target, Wand2, Download, ArrowRight } from "lucide-react"

const steps = [
  {
    icon: Target,
    step: "01",
    title: "Choose Your Niche",
    description:
      "Select whether you're running a café or clothing brand to get tailored AI content and marketing strategies.",
  },
  {
    icon: Wand2,
    step: "02",
    title: "Generate AI Content",
    description:
      "Our AI creates posts, videos, virtual models, and complete marketing campaigns customized for your business.",
  },
  {
    icon: Download,
    step: "03",
    title: "Download & Publish",
    description:
      "Get your content instantly and publish across all platforms with built-in analytics to track performance.",
  },
]

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-balance">
            How <span className="gradient-text">It Works</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Get professional marketing content in just three simple steps. No design experience required.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <Card className="text-center h-full border-border/50 hover:border-primary/50 transition-colors group">
                <CardHeader>
                  <div className="mx-auto mb-4 relative">
                    <div className="absolute inset-0 bg-primary/20 rounded-full blur-lg group-hover:blur-xl transition-all"></div>
                    <div className="relative bg-primary/10 p-4 rounded-full w-fit mx-auto group-hover:bg-primary/20 transition-colors">
                      <step.icon className="h-10 w-10 text-primary" />
                    </div>
                  </div>
                  <div className="text-sm font-mono text-primary mb-2">{step.step}</div>
                  <CardTitle className="text-xl font-semibold">{step.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-muted-foreground text-base">{step.description}</CardDescription>
                </CardContent>
              </Card>

              {/* Arrow connector */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                  <ArrowRight className="h-8 w-8 text-primary/50" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
