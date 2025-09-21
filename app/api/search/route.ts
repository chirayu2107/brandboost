import { openai } from "@ai-sdk/openai"
import { generateText } from "ai"

const searchableContent = [
  {
    title: "AI Content Generation",
    description: "Generate social media posts, product descriptions, and email campaigns",
    url: "/features#content",
  },
  {
    title: "Video Creation",
    description: "Create promo videos, product showcases, and brand stories",
    url: "/features#video",
  },
  {
    title: "Virtual Models",
    description: "Fashion modeling, product photography, and brand representation",
    url: "/features#models",
  },
  {
    title: "Analytics Dashboard",
    description: "Track engagement metrics, ROI, and performance insights",
    url: "/features#analytics",
  },
  { title: "Pricing Plans", description: "Starter, Professional, and Enterprise pricing options", url: "/pricing" },
  { title: "Documentation", description: "API docs, tutorials, and integration guides", url: "/docs" },
  { title: "Getting Started", description: "Sign up and start using BRANDBOOST AI", url: "/signup" },
]

export async function POST(req: Request) {
  try {
    const { query } = await req.json()

    if (!query || query.trim().length === 0) {
      return Response.json({ results: [] })
    }

    // Simple text-based search
    const results = searchableContent.filter(
      (item) =>
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.description.toLowerCase().includes(query.toLowerCase()),
    )

    // If no direct matches, use AI to find relevant content
    if (results.length === 0) {
      const { text } = await generateText({
        model: openai("gpt-4"),
        messages: [
          {
            role: "system",
            content: `You are a search assistant for BRANDBOOST AI. Available content: ${JSON.stringify(searchableContent)}. Return the most relevant items based on the user's query.`,
          },
          { role: "user", content: `Find content related to: ${query}` },
        ],
        maxTokens: 500,
      })

      // For now, return a smart suggestion
      return Response.json({
        results: searchableContent.slice(0, 3),
        aiSuggestion: text,
      })
    }

    return Response.json({ results })
  } catch (error) {
    console.error("Search error:", error)
    return Response.json({ error: "Search failed" }, { status: 500 })
  }
}
