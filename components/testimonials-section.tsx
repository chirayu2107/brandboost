import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Chen",
    business: "Brew & Beans Café",
    content:
      "BRANDBOOST AI transformed our social media presence. We went from posting once a week to daily engaging content that actually brings customers through our doors.",
    rating: 5,
  },
  {
    name: "Marcus Rodriguez",
    business: "Urban Threads Boutique",
    content:
      "The virtual model feature is incredible! We can showcase our entire collection without expensive photoshoots. Our online sales increased by 200% in just 3 months.",
    rating: 5,
  },
  {
    name: "Emma Thompson",
    business: "The Coffee Corner",
    content:
      "Simple, effective, and affordable. The AI generates content that perfectly matches our brand voice. It's like having a full marketing team for the price of a coffee subscription.",
    rating: 5,
  },
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-balance">
            What Our <span className="gradient-text">Customers Say</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Join thousands of successful businesses that have transformed their marketing with BRANDBOOST AI.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="border-border/50 hover:border-primary/50 transition-all duration-300 hover:scale-105"
            >
              <CardContent className="p-6">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>

                <blockquote className="text-muted-foreground mb-6 italic">"{testimonial.content}"</blockquote>

                <div className="border-t border-border pt-4">
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.business}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
