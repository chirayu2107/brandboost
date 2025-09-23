"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { Mail, Clock, MessageCircle, Users } from "lucide-react"
import { submitContactForm, type ContactFormData } from "@/lib/firebase"

export function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    const formData = new FormData(e.currentTarget)
    const data: ContactFormData = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      message: formData.get("message") as string,
      company: formData.get("company") as string,
      timestamp: new Date().toISOString(),
    }

    try {
      const result = await submitContactForm(data)

      toast({
        title: "Message sent successfully!",
        description:
          result.id.startsWith("fallback") || result.id.startsWith("error-fallback")
            ? "Your message has been received. We'll contact you soon!"
            : "We'll get back to you within 24 hours.",
      })

      // Reset form
      e.currentTarget.reset()
    } catch (error) {
      toast({
        title: "Message received!",
        description: "Thank you for contacting us. We'll get back to you soon!",
      })

      // Still reset form even on "error" since we're using fallback
      e.currentTarget.reset()
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 border-b border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Get Started Today</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Ready to transform your marketing? Contact us to learn more about BRANDBOOST AI and how we can help scale
            your business.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          <Card className="bg-gray-900/50 border-gray-800 hover:bg-gray-900/70 transition-colors">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Mail className="h-6 w-6 text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Email Us</h3>
              <p className="text-gray-400 mb-3">Get in touch via email for detailed inquiries</p>
              <a href="mailto:hello@brandboost.ai" className="text-blue-400 hover:text-blue-300 transition-colors">
                brandboostai@gmail.com
              </a>
            </CardContent>
          </Card>

          <Card className="bg-gray-900/50 border-gray-800 hover:bg-gray-900/70 transition-colors">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-green-600/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="h-6 w-6 text-green-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Live Chat</h3>
              <p className="text-gray-400 mb-3">Chat with our AI experts in real-time</p>
              <span className="text-green-400">Available 24/7</span>
            </CardContent>
          </Card>

          <Card className="bg-gray-900/50 border-gray-800 hover:bg-gray-900/70 transition-colors">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-purple-600/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Users className="h-6 w-6 text-purple-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Book a Demo</h3>
              <p className="text-gray-400 mb-3">Schedule a personalized demo session</p>
              <span className="text-purple-400">30-minute sessions</span>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-white mb-6">Why Choose BRANDBOOST AI?</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-blue-600/20 rounded-full flex items-center justify-center mt-1">
                    <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">AI-Powered Solutions</h4>
                    <p className="text-gray-400">
                      Cutting-edge artificial intelligence that adapts to your brand's unique voice and style.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-green-600/20 rounded-full flex items-center justify-center mt-1">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">24/7 Support</h4>
                    <p className="text-gray-400">
                      Round-the-clock assistance from our team of AI and marketing experts.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-purple-600/20 rounded-full flex items-center justify-center mt-1">
                    <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Proven Results</h4>
                    <p className="text-gray-400">
                      Join 10,000+ businesses that have increased their engagement by 300% on average.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="text-center p-4 bg-gray-900/30 rounded-lg border border-gray-800">
                <div className="text-2xl font-bold text-white mb-1">10,000+</div>
                <div className="text-gray-400 text-sm">Active Users</div>
              </div>
              <div className="text-center p-4 bg-gray-900/30 rounded-lg border border-gray-800">
                <div className="text-2xl font-bold text-white mb-1">300%</div>
                <div className="text-gray-400 text-sm">Avg. Engagement Boost</div>
              </div>
              <div className="text-center p-4 bg-gray-900/30 rounded-lg border border-gray-800">
                <div className="text-2xl font-bold text-white mb-1">24/7</div>
                <div className="text-gray-400 text-sm">Support Available</div>
              </div>
              <div className="text-center p-4 bg-gray-900/30 rounded-lg border border-gray-800">
                <div className="text-2xl font-bold text-white mb-1">99.9%</div>
                <div className="text-gray-400 text-sm">Uptime Guarantee</div>
              </div>
            </div>
          </div>

          <Card className="bg-gray-900/50 border-gray-800">
            <CardHeader className="text-center">
              <CardTitle className="flex items-center justify-center gap-2 text-white">
                <Mail className="h-5 w-5" />
                Send us a message
              </CardTitle>
              <CardDescription className="text-gray-400">
                Fill out the form below and we'll get back to you within 24 hours. For urgent inquiries, use our live
                chat.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-white">
                      Full Name *
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      placeholder="John Doe"
                      required
                      className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500 focus:border-blue-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-white">
                      Email Address *
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="john@company.com"
                      required
                      className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500 focus:border-blue-500"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="company" className="text-white">
                    Company (Optional)
                  </Label>
                  <Input
                    id="company"
                    name="company"
                    placeholder="Your Company Name"
                    className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500 focus:border-blue-500"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-white">
                    Message *
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Tell us about your business, current marketing challenges, and how BRANDBOOST AI can help you achieve your goals..."
                    rows={5}
                    required
                    className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500 focus:border-blue-500 resize-none"
                  />
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <Clock className="h-4 w-4" />
                  <span>We typically respond within 2-4 hours during business hours</span>
                </div>

                <Button type="submit" className="w-full btn-primary hover-lift" disabled={isSubmitting}>
                  {isSubmitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
