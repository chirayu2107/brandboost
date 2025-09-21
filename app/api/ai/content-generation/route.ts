import { openai } from "@ai-sdk/openai"
import { generateText } from "ai"

export async function POST(req: Request) {
  try {
    const { prompt, type } = await req.json()

    let systemPrompt = ""
    switch (type) {
      case "social-media":
        systemPrompt =
          "You are a social media content expert. Create engaging, viral-worthy posts that drive engagement and brand awareness."
        break
      case "product-description":
        systemPrompt =
          "You are a product marketing expert. Create compelling product descriptions that highlight benefits and drive conversions."
        break
      case "email-campaign":
        systemPrompt =
          "You are an email marketing expert. Create persuasive email campaigns that drive opens, clicks, and conversions."
        break
      default:
        systemPrompt = "You are a marketing content expert. Create high-quality marketing content."
    }

    const { text } = await generateText({
      model: openai("gpt-4"),
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: prompt },
      ],
      maxTokens: 1000,
      temperature: 0.7,
    })

    return Response.json({ content: text })
  } catch (error) {
    console.error("Content generation error:", error)
    return Response.json({ error: "Failed to generate content" }, { status: 500 })
  }
}
