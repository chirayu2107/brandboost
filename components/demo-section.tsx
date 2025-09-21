import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Monitor, Smartphone, Video, ImageIcon } from "lucide-react"

export function DemoSection() {
  return (
    <section id="demo" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-balance">
            See It In <span className="gradient-text">Action</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Explore our intuitive dashboard and see how easy it is to create professional marketing content.
          </p>
          <Badge variant="secondary" className="mt-4">
            Demo only – no real AI generation yet
          </Badge>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Dashboard Preview */}
          <Card className="border-border/50 hover:border-primary/50 transition-colors">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Monitor className="h-6 w-6 text-primary" />
                <CardTitle>Dashboard Overview</CardTitle>
              </div>
              <CardDescription>Clean, intuitive interface for managing all your AI-generated content</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="bg-muted/50 rounded-lg p-6 space-y-4">
                <div className="flex justify-between items-center">
                  <div className="text-sm font-medium">Content Generated This Month</div>
                  <div className="text-2xl font-bold text-primary">247</div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Social Posts</span>
                    <span>156</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Video Ads</span>
                    <span>23</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Virtual Models</span>
                    <span>68</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Mobile App Preview */}
          <Card className="border-border/50 hover:border-primary/50 transition-colors">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Smartphone className="h-6 w-6 text-primary" />
                <CardTitle>Mobile Experience</CardTitle>
              </div>
              <CardDescription>Create and manage content on the go with our mobile-optimized interface</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="bg-muted/50 rounded-lg p-6">
                <div className="bg-background rounded-lg p-4 space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-primary/20 rounded-full"></div>
                    <div>
                      <div className="text-sm font-medium">New Post Generated</div>
                      <div className="text-xs text-muted-foreground">2 minutes ago</div>
                    </div>
                  </div>
                  <div className="text-sm">
                    "Fresh coffee, fresh vibes ☕ Start your morning right with our signature blend!"
                  </div>
                  <div className="flex gap-2">
                    <Badge variant="outline" className="text-xs">
                      Instagram
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      Facebook
                    </Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* AI Video Ads */}
          <Card className="border-border/50 hover:border-primary/50 transition-colors">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Video className="h-6 w-6 text-primary" />
                <CardTitle>AI Video Ads</CardTitle>
              </div>
              <CardDescription>Professional promotional videos created automatically</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="bg-muted/50 rounded-lg aspect-video flex items-center justify-center">
                <div className="text-center">
                  <Video className="h-12 w-12 text-primary mx-auto mb-2" />
                  <div className="text-sm font-medium">Sample Video Ad</div>
                  <div className="text-xs text-muted-foreground">30-second promotional video</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Virtual Models */}
          <Card className="border-border/50 hover:border-primary/50 transition-colors">
            <CardHeader>
              <div className="flex items-center gap-3">
                <ImageIcon className="h-6 w-6 text-primary" />
                <CardTitle>Virtual Models</CardTitle>
              </div>
              <CardDescription>AI-generated models for clothing lookbooks and product showcases</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="bg-muted/50 rounded-lg aspect-video flex items-center justify-center">
                <div className="text-center">
                  <ImageIcon className="h-12 w-12 text-primary mx-auto mb-2" />
                  <div className="text-sm font-medium">Virtual Model Gallery</div>
                  <div className="text-xs text-muted-foreground">Professional lookbook images</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
