"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Bot, Video, Users, Loader2 } from "lucide-react"

export default function AIPlayground() {
  const [activeTab, setActiveTab] = useState("content")
  const [prompt, setPrompt] = useState("")
  const [result, setResult] = useState("")
  const [loading, setLoading] = useState(false)
  const [contentType, setContentType] = useState("social-media")
  const [videoType, setVideoType] = useState("promo")
  const [modelType, setModelType] = useState("fashion")

  const handleGenerate = async () => {
    if (!prompt.trim()) return

    setLoading(true)
    setResult("")

    try {
      let endpoint = ""
      let body = {}

      switch (activeTab) {
        case "content":
          endpoint = "/api/ai/content-generation"
          body = { prompt, type: contentType }
          break
        case "video":
          endpoint = "/api/ai/video-creation"
          body = { prompt, videoType }
          break
        case "models":
          endpoint = "/api/ai/virtual-models"
          body = { prompt, modelType }
          break
      }

      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      })

      const data = await response.json()

      if (data.error) {
        setResult(`Error: ${data.error}`)
      } else {
        setResult(data.content || data.videoScript || data.modelConcept || "Generated successfully!")
      }
    } catch (error) {
      setResult("Failed to generate content. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-black pt-20 pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">AI Playground</h1>
          <p className="text-xl text-gray-400">Test our AI models and see the magic happen</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Sidebar */}
          <div className="space-y-4">
            <Card className="bg-gray-900 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">AI Models</CardTitle>
                <CardDescription className="text-gray-400">Choose an AI model to test</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button
                  variant={activeTab === "content" ? "default" : "ghost"}
                  className="w-full justify-start"
                  onClick={() => setActiveTab("content")}
                >
                  <Bot className="w-4 h-4 mr-2" />
                  Content Generation
                </Button>
                <Button
                  variant={activeTab === "video" ? "default" : "ghost"}
                  className="w-full justify-start"
                  onClick={() => setActiveTab("video")}
                >
                  <Video className="w-4 h-4 mr-2" />
                  Video Creation
                </Button>
                <Button
                  variant={activeTab === "models" ? "default" : "ghost"}
                  className="w-full justify-start"
                  onClick={() => setActiveTab("models")}
                >
                  <Users className="w-4 h-4 mr-2" />
                  Virtual Models
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="bg-gray-900 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">
                  {activeTab === "content" && "AI Content Generation"}
                  {activeTab === "video" && "AI Video Creation"}
                  {activeTab === "models" && "AI Virtual Models"}
                </CardTitle>
                <CardDescription className="text-gray-400">
                  {activeTab === "content" && "Generate social media posts, product descriptions, and email campaigns"}
                  {activeTab === "video" && "Create video scripts and concepts for marketing content"}
                  {activeTab === "models" && "Generate virtual model photography concepts"}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Type Selection */}
                {activeTab === "content" && (
                  <Select value={contentType} onValueChange={setContentType}>
                    <SelectTrigger className="bg-gray-800 border-gray-600 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-800 border-gray-600">
                      <SelectItem value="social-media">Social Media Post</SelectItem>
                      <SelectItem value="product-description">Product Description</SelectItem>
                      <SelectItem value="email-campaign">Email Campaign</SelectItem>
                    </SelectContent>
                  </Select>
                )}

                {activeTab === "video" && (
                  <Select value={videoType} onValueChange={setVideoType}>
                    <SelectTrigger className="bg-gray-800 border-gray-600 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-800 border-gray-600">
                      <SelectItem value="promo">Promo Video</SelectItem>
                      <SelectItem value="product-showcase">Product Showcase</SelectItem>
                      <SelectItem value="brand-story">Brand Story</SelectItem>
                    </SelectContent>
                  </Select>
                )}

                {activeTab === "models" && (
                  <Select value={modelType} onValueChange={setModelType}>
                    <SelectTrigger className="bg-gray-800 border-gray-600 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-800 border-gray-600">
                      <SelectItem value="fashion">Fashion Modeling</SelectItem>
                      <SelectItem value="product">Product Photography</SelectItem>
                      <SelectItem value="brand">Brand Representation</SelectItem>
                    </SelectContent>
                  </Select>
                )}

                {/* Prompt Input */}
                <Textarea
                  placeholder={
                    activeTab === "content"
                      ? "Describe what content you want to generate..."
                      : activeTab === "video"
                        ? "Describe the video concept you want to create..."
                        : "Describe the virtual model photography concept..."
                  }
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="bg-gray-800 border-gray-600 text-white placeholder-gray-400 min-h-[100px]"
                />

                <Button onClick={handleGenerate} disabled={loading || !prompt.trim()} className="w-full btn-primary">
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    "Generate"
                  )}
                </Button>
              </CardContent>
            </Card>

            {/* Results */}
            {result && (
              <Card className="bg-gray-900 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white">Generated Result</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-gray-800 p-4 rounded-lg">
                    <pre className="text-gray-300 whitespace-pre-wrap text-sm">{result}</pre>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
