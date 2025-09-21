"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  BookOpen,
  Code,
  Zap,
  Settings,
  Users,
  BarChart3,
  Search,
  ArrowRight,
  ExternalLink,
  ChevronDown,
} from "lucide-react"
import { useState } from "react"

export default function DocsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [expandedSections, setExpandedSections] = useState<number[]>([])

  const docSections = [
    {
      icon: <BookOpen className="w-6 h-6" />,
      title: "Getting Started",
      description: "Quick start guide to set up your first campaign",
      articles: [
        { title: "Installation", description: "Set up BRANDBOOST AI in minutes", time: "5 min read" },
        { title: "First Campaign", description: "Create your first marketing campaign", time: "10 min read" },
        { title: "Basic Configuration", description: "Configure your account settings", time: "8 min read" },
      ],
      badge: "Beginner",
    },
    {
      icon: <Code className="w-6 h-6" />,
      title: "API Reference",
      description: "Complete API documentation and code examples",
      articles: [
        { title: "Authentication", description: "API key setup and security", time: "7 min read" },
        { title: "Endpoints", description: "Complete endpoint reference", time: "15 min read" },
        { title: "SDKs", description: "Official SDKs and libraries", time: "12 min read" },
      ],
      badge: "Developer",
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "AI Features",
      description: "Learn how to leverage AI-powered marketing tools",
      articles: [
        { title: "Content Generation", description: "AI-powered content creation", time: "12 min read" },
        { title: "Audience Targeting", description: "Smart audience segmentation", time: "10 min read" },
        { title: "Optimization", description: "Campaign optimization techniques", time: "15 min read" },
      ],
      badge: "Advanced",
    },
    {
      icon: <Settings className="w-6 h-6" />,
      title: "Configuration",
      description: "Customize BRANDBOOST AI for your business needs",
      articles: [
        { title: "Settings", description: "Account and project settings", time: "8 min read" },
        { title: "Integrations", description: "Connect third-party services", time: "12 min read" },
        { title: "Webhooks", description: "Real-time event notifications", time: "10 min read" },
      ],
      badge: "Setup",
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Team Management",
      description: "Manage users, roles, and permissions",
      articles: [
        { title: "User Roles", description: "Understanding user permissions", time: "6 min read" },
        { title: "Permissions", description: "Fine-grained access control", time: "8 min read" },
        { title: "Team Settings", description: "Manage your team workspace", time: "5 min read" },
      ],
      badge: "Management",
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Analytics & Reporting",
      description: "Track performance and generate insights",
      articles: [
        { title: "Dashboards", description: "Custom dashboard creation", time: "10 min read" },
        { title: "Custom Reports", description: "Build detailed reports", time: "12 min read" },
        { title: "Data Export", description: "Export your data", time: "5 min read" },
      ],
      badge: "Analytics",
    },
  ]

  const quickLinks = [
    { title: "API Keys", href: "#", description: "Manage your API authentication", category: "Setup" },
    { title: "Webhooks", href: "#", description: "Set up real-time notifications", category: "Integration" },
    { title: "Rate Limits", href: "#", description: "Understanding API limitations", category: "API" },
    { title: "Error Codes", href: "#", description: "Common errors and solutions", category: "Troubleshooting" },
  ]

  const filteredSections = docSections.filter(
    (section) =>
      section.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      section.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      section.articles.some(
        (article) =>
          article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          article.description.toLowerCase().includes(searchQuery.toLowerCase()),
      ),
  )

  const toggleSection = (index: number) => {
    setExpandedSections((prev) => (prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]))
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <Navigation />

      <main className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
              Documentation &
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-400"> Guides</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto text-pretty mb-8">
              Everything you need to know to get the most out of BRANDBOOST AI.
            </p>

            <div className="max-w-md mx-auto relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="Search documentation..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-gray-900 border-gray-700 text-white placeholder-gray-400 focus:border-teal-500 focus:ring-teal-500"
              />
            </div>
          </div>

          {/* Quick Links */}
          <div className="mb-16">
            <h2 className="text-2xl font-bold mb-6">Quick Links</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {quickLinks.map((link, index) => (
                <Card
                  key={index}
                  className="bg-gray-900/50 border-gray-800 hover:border-gray-700 transition-all duration-300 cursor-pointer hover:scale-105"
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="secondary" className="bg-gray-800 text-gray-300 text-xs">
                        {link.category}
                      </Badge>
                      <ExternalLink className="w-4 h-4 text-gray-400" />
                    </div>
                    <h3 className="font-semibold text-white mb-1">{link.title}</h3>
                    <p className="text-sm text-gray-400">{link.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Documentation Sections */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
            {filteredSections.map((section, index) => (
              <Card
                key={index}
                className="bg-gray-900/50 border-gray-800 hover:border-gray-700 transition-all duration-300"
              >
                <CardHeader>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2 bg-teal-500/10 rounded-lg text-teal-400">{section.icon}</div>
                    <Badge variant="secondary" className="bg-gray-800 text-gray-300">
                      {section.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-white text-xl">{section.title}</CardTitle>
                  <CardDescription className="text-gray-400">{section.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {section.articles
                      .slice(0, expandedSections.includes(index) ? section.articles.length : 2)
                      .map((article, articleIndex) => (
                        <div
                          key={articleIndex}
                          className="p-3 rounded-lg hover:bg-gray-800/50 transition-colors cursor-pointer border border-transparent hover:border-gray-700"
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-white font-medium text-sm">{article.title}</span>
                            <ArrowRight className="w-4 h-4 text-gray-500" />
                          </div>
                          <p className="text-xs text-gray-400 mb-1">{article.description}</p>
                          <span className="text-xs text-gray-500">{article.time}</span>
                        </div>
                      ))}
                    {section.articles.length > 2 && (
                      <button
                        onClick={() => toggleSection(index)}
                        className="flex items-center gap-2 text-sm text-teal-400 hover:text-teal-300 transition-colors"
                      >
                        {expandedSections.includes(index) ? "Show less" : `Show ${section.articles.length - 2} more`}
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${expandedSections.includes(index) ? "rotate-180" : ""}`}
                        />
                      </button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-20">
            <div className="bg-gradient-to-r from-teal-500/10 to-blue-500/10 rounded-2xl p-6 lg:p-8 border border-gray-800">
              <div className="text-center">
                <h2 className="text-2xl lg:text-3xl font-bold mb-4">Need Help?</h2>
                <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
                  Can't find what you're looking for? Our support team is here to help you succeed.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button variant="outline" className="border-gray-700 text-white hover:bg-gray-800 bg-transparent">
                    Contact Support
                  </Button>
                  <Button className="bg-gradient-to-r from-teal-500 to-blue-500 hover:from-teal-600 hover:to-blue-600 text-white">
                    Join Community
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
