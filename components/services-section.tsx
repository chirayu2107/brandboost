import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Brain, Video, Users, Palette, Calendar, BarChart3, Wand2, Camera } from "lucide-react"

const services = [
  {
    icon: Brain,
    title: "AI-Powered Marketing Kits",
    description:
      "Complete marketing packages tailored for your café or clothing brand with AI-generated content strategies.",
    task: "Generate Marketing Kit",
    taskDescription: "Create a complete 30-day marketing strategy with content calendar",
  },
  {
    icon: Wand2,
    title: "AI Content Generator",
    description:
      "Create engaging social media posts, captions, and marketing copy that resonates with your target audience.",
    task: "Generate Content",
    taskDescription: "Create 10 social media posts with captions and hashtags",
  },
  {
    icon: Video,
    title: "AI-Generated Video Ads",
    description: "Professional promotional videos created automatically with your brand assets and messaging.",
    task: "Create Video Ad",
    taskDescription: "Generate a 30-second promotional video for your brand",
  },
  {
    icon: Users,
    title: "AI Virtual Models",
    description: "Stunning virtual models for clothing lookbooks and product showcases without expensive photoshoots.",
    task: "Generate Virtual Model",
    taskDescription: "Create AI models showcasing your clothing collection",
  },
  {
    icon: Palette,
    title: "Branding Mini-Kits",
    description: "Complete brand identity packages including logos, color palettes, and social media covers.",
    task: "Design Brand Kit",
    taskDescription: "Create logo, color palette, and social media templates",
  },
  {
    icon: Calendar,
    title: "Content Scheduling",
    description: "Automated content scheduling and publishing across all your social media platforms.",
    task: "Schedule Content",
    taskDescription: "Set up automated posting for the next 30 days",
  },
  {
    icon: BarChart3,
    title: "Analytics & Insights",
    description: "Detailed performance analytics to track your marketing success and optimize campaigns.",
    task: "View Analytics",
    taskDescription: "Get detailed performance report and optimization tips",
  },
  {
    icon: Camera,
    title: "Product Photography AI",
    description: "Transform simple product photos into professional marketing images with AI enhancement.",
    task: "Enhance Photos",
    taskDescription: "Upload and enhance 10 product photos professionally",
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary/5 rounded-full blur-xl animate-pulse-slow"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-secondary/5 rounded-full blur-xl animate-bounce-slow"></div>
        <div className="absolute top-1/2 left-1/2 w-24 h-24 bg-accent/5 rounded-full blur-xl animate-spin-slow"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-balance">
            Powerful <span className="gradient-text text-shimmer">AI Features</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty animate-pulse-slow">
            Everything you need to create professional marketing content and grow your business with AI-powered tools.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group card-hover border-border/50 hover:border-primary/50 bg-card/80 backdrop-blur-sm"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 relative">
                  <div className="absolute inset-0 bg-primary/20 rounded-full blur-lg animate-pulse-slow"></div>
                  <div className="relative p-4 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 rounded-full w-fit group-hover:from-primary/20 group-hover:via-secondary/20 group-hover:to-accent/20 transition-all duration-500 animate-float">
                    <service.icon className="h-8 w-8 text-primary group-hover:text-secondary transition-colors duration-300 group-hover:animate-pulse" />
                  </div>
                  {/* Orbiting dots */}
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full animate-ping"></div>
                  <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-secondary rounded-full animate-bounce"></div>
                </div>
                <CardTitle className="text-lg font-semibold group-hover:text-primary transition-colors">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                <CardDescription className="text-muted-foreground group-hover:text-foreground transition-colors">
                  {service.description}
                </CardDescription>
                <div className="space-y-2">
                  <Button
                    className="w-full bg-gradient-to-r from-primary to-secondary hover:from-secondary hover:to-accent transition-all duration-300 hover:scale-105 animate-glow"
                    size="sm"
                  >
                    {service.task}
                  </Button>
                  <p className="text-xs text-muted-foreground group-hover:text-primary transition-colors">
                    {service.taskDescription}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
