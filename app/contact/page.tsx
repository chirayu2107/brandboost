import { Navigation } from "@/components/navigation"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Mail, Phone, MapPin, Clock } from "lucide-react"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-black grid-bg">
      <Navigation />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 text-balance">Get in Touch</h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto text-pretty">
              Ready to transform your marketing with AI? We're here to help you get started and answer any questions.
            </p>
          </div>
        </section>

        {/* Contact Info Cards */}
        <section className="py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
              <Card className="bg-gray-900/50 border-gray-800 hover:bg-gray-900/70 transition-colors">
                <CardContent className="p-6 text-center">
                  <Mail className="w-8 h-8 text-white mx-auto mb-4" />
                  <h3 className="font-semibold text-white mb-2">Email</h3>
                  <p className="text-gray-400 text-sm">brandboostai@gmail.com</p>
                </CardContent>
              </Card>

              <Card className="bg-gray-900/50 border-gray-800 hover:bg-gray-900/70 transition-colors">
                <CardContent className="p-6 text-center">
                  <Phone className="w-8 h-8 text-white mx-auto mb-4" />
                  <h3 className="font-semibold text-white mb-2">Phone</h3>
                  <p className="text-gray-400 text-sm">+91 7597761297</p>
                  <p className="text-gray-400 text-sm">+91 8824976872</p>
                </CardContent>
              </Card>

              <Card className="bg-gray-900/50 border-gray-800 hover:bg-gray-900/70 transition-colors">
                <CardContent className="p-6 text-center">
                  <MapPin className="w-8 h-8 text-white mx-auto mb-4" />
                  <h3 className="font-semibold text-white mb-2">Office</h3>
                  <p className="text-gray-400 text-sm">Chittorgarh, IN</p>
                </CardContent>
              </Card>

              <Card className="bg-gray-900/50 border-gray-800 hover:bg-gray-900/70 transition-colors">
                <CardContent className="p-6 text-center">
                  <Clock className="w-8 h-8 text-white mx-auto mb-4" />
                  <h3 className="font-semibold text-white mb-2">Response Time</h3>
                  <p className="text-gray-400 text-sm">Within 24 hours</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Contact Form */}
        <ContactSection />

        {/* FAQ Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-white mb-4">Frequently Asked Questions</h2>
              <p className="text-gray-400">Quick answers to common questions about BRANDBOOST AI</p>
            </div>

            <div className="space-y-6">
              <Card className="bg-gray-900/50 border-gray-800">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-white mb-2">How quickly can I get started?</h3>
                  <p className="text-gray-400">
                    You can start using BRANDBOOST AI immediately after signing up. Our onboarding process takes less
                    than 5 minutes.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gray-900/50 border-gray-800">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-white mb-2">Do you offer custom solutions?</h3>
                  <p className="text-gray-400">
                    Yes! We provide custom AI solutions tailored to your specific business needs. Contact us to discuss
                    your requirements.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gray-900/50 border-gray-800">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-white mb-2">What kind of support do you provide?</h3>
                  <p className="text-gray-400">
                    We offer 24/7 email support, live chat during business hours, and dedicated account management for
                    enterprise customers.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gray-900/50 border-gray-800">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-white mb-2">Can I cancel my subscription anytime?</h3>
                  <p className="text-gray-400">
                    Absolutely. You can cancel your subscription at any time with no cancellation fees. Your access
                    continues until the end of your billing period.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
