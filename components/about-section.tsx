import { Card, CardContent } from "@/components/ui/card"
import { Lightbulb, Target, Zap } from "lucide-react"

export function AboutSection() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-balance">
              About <span className="gradient-text">BRANDBOOST AI</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-8 text-pretty">
              We help small businesses grow with AI-powered marketing and creative content. Our mission is to
              democratize professional marketing tools and make them accessible to every café and clothing brand,
              regardless of budget or technical expertise.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <Lightbulb className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Innovation First</h3>
                  <p className="text-muted-foreground">
                    Cutting-edge AI technology that stays ahead of marketing trends and delivers results.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Targeted Solutions</h3>
                  <p className="text-muted-foreground">
                    Specialized tools designed specifically for cafés and clothing brands' unique needs.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Lightning Fast</h3>
                  <p className="text-muted-foreground">
                    Generate professional marketing content in seconds, not hours or days.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <Card className="border-border/50 hover:border-primary/50 transition-colors">
              <CardContent className="p-8">
                <div className="space-y-6">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-primary mb-2">10,000+</div>
                    <div className="text-muted-foreground">Businesses Served</div>
                  </div>

                  <div className="grid grid-cols-2 gap-6 text-center">
                    <div>
                      <div className="text-2xl font-bold text-primary mb-1">500K+</div>
                      <div className="text-sm text-muted-foreground">Posts Generated</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-primary mb-1">50K+</div>
                      <div className="text-sm text-muted-foreground">Videos Created</div>
                    </div>
                  </div>

                  <div className="text-center pt-4 border-t border-border">
                    <div className="text-lg font-semibold mb-2">Average Results</div>
                    <div className="text-sm text-muted-foreground">
                      <div>📈 300% increase in engagement</div>
                      <div>⚡ 80% faster content creation</div>
                      <div>💰 50% reduction in marketing costs</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 bg-primary/20 rounded-full p-3 animate-float">
              <Zap className="h-6 w-6 text-primary" />
            </div>
            <div
              className="absolute -bottom-4 -left-4 bg-accent/20 rounded-full p-3 animate-float"
              style={{ animationDelay: "2s" }}
            >
              <Target className="h-6 w-6 text-accent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
